import { PrismaService } from '@/lib/prisma/prisma.service';
import { Logger, UsePipes, ValidationPipe } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import * as crypto from 'crypto';
import { Server, Socket } from 'socket.io';
import { GUEST_SESSION_COOKIE } from '../guest-session/guest-session.controller';
import {
  GuestSessionService,
  GuestSessionSummary,
} from '../guest-session/guest-session.service';
import { PresenceService } from '../guest-session/presence.service';
import {
  BlockPeerDto,
  MatchCancelDto,
  MatchStartDto,
  ReportPeerDto,
  RoomActionDto,
  SendChatMessageDto,
  TypingDto,
} from './dto/socket-events.dto';
import { MatchingService } from './matching.service';
import {
  ClientEvents,
  ServerEvents,
  SocketSessionData,
} from './stranger-chat.types';

@WebSocketGateway({
  transports: ['websocket', 'polling'],
})
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }),
)
export class StrangerChatGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(StrangerChatGateway.name);

  constructor(
    private readonly guestSessionService: GuestSessionService,
    private readonly presenceService: PresenceService,
    private readonly matchingService: MatchingService,
    private readonly prisma: PrismaService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const rawToken = this.extractTokenFromHandshake(client);
      if (!rawToken) {
        this.emitError(client, 'UNAUTHORIZED', 'Missing session token');
        client.disconnect(true);
        return;
      }

      const session = await this.guestSessionService.validateToken(rawToken);
      const { allowed } = await this.presenceService.registerSocket(
        session.id,
        client.id,
      );

      if (!allowed) {
        this.emitError(
          client,
          'CONNECTION_LIMIT',
          'Too many active tabs for this session',
        );
        client.disconnect(true);
        return;
      }

      (client.data as SocketSessionData).session = session;
      await client.join(this.sessionRoom(session.id));

      // Rejoin active chat room on page refresh / reconnect
      const activeRoomId = await this.matchingService.getSessionRoomId(
        session.id,
      );
      let activeRoomSummary: {
        roomId: string;
        peerDisplayName: string;
      } | null = null;

      if (activeRoomId) {
        const verified = await this.matchingService.verifyRoomMembership(
          activeRoomId,
          session.id,
        );
        if (verified) {
          await client.join(this.chatRoom(activeRoomId));
          activeRoomSummary = {
            roomId: activeRoomId,
            peerDisplayName:
              verified.room.displayNames[verified.peerSessionId] ?? 'Stranger',
          };
        }
      }

      client.emit(ServerEvents.SESSION_READY, {
        session,
        activeRoom: activeRoomSummary,
      });

      const onlineCount =
        await this.presenceService.getApproximateOnlineCount();
      this.server.emit(ServerEvents.PRESENCE_UPDATE, { onlineCount });
    } catch (err) {
      this.emitError(
        client,
        'AUTH_FAILED',
        err instanceof Error ? err.message : 'Authentication failed',
      );
      client.disconnect(true);
    }
  }

  async handleDisconnect(client: Socket) {
    const { sessionId, remainingSockets } =
      await this.presenceService.unregisterSocket(client.id);

    if (!sessionId || remainingSockets > 0) {
      return;
    }

    const session = (client.data as SocketSessionData | undefined)?.session;
    await this.matchingService.cancelMatch(
      sessionId,
      session?.preferredLanguage,
    );

    const activeRoomId = await this.matchingService.getSessionRoomId(sessionId);
    if (activeRoomId) {
      const ended = await this.matchingService.endRoom(activeRoomId, sessionId);
      if (ended) {
        this.server
          .to(this.sessionRoom(ended.peerSessionId))
          .emit(ServerEvents.CHAT_PEER_LEFT, {
            roomId: activeRoomId,
            reason: 'DISCONNECT',
          });
        this.server
          .to(this.chatRoom(activeRoomId))
          .emit(ServerEvents.CHAT_ENDED, {
            roomId: activeRoomId,
            reason: 'DISCONNECT',
          });
        await this.server
          .in(this.chatRoom(activeRoomId))
          .socketsLeave(this.chatRoom(activeRoomId));
      }
    }

    const onlineCount = await this.presenceService.getApproximateOnlineCount();
    this.server.emit(ServerEvents.PRESENCE_UPDATE, { onlineCount });
  }

  @SubscribeMessage(ClientEvents.SESSION_RESUME)
  async handleSessionResume(@ConnectedSocket() client: Socket) {
    const session = this.getSession(client);
    if (!session) return;

    await this.presenceService.heartbeat(session.id, client.id);
    const activeRoomId = await this.matchingService.getSessionRoomId(session.id);

    let activeRoomSummary: {
      roomId: string;
      peerDisplayName: string;
    } | null = null;

    if (activeRoomId) {
      const verified = await this.matchingService.verifyRoomMembership(
        activeRoomId,
        session.id,
      );
      if (verified) {
        await client.join(this.chatRoom(activeRoomId));
        activeRoomSummary = {
          roomId: activeRoomId,
          peerDisplayName:
            verified.room.displayNames[verified.peerSessionId] ?? 'Stranger',
        };
      }
    }

    client.emit(ServerEvents.SESSION_READY, {
      session,
      activeRoom: activeRoomSummary,
    });
  }

  @SubscribeMessage(ClientEvents.MATCH_START)
  async handleMatchStart(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: MatchStartDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    const allowed = await this.matchingService.checkRateLimit(
      session.id,
      'match_start',
      10,
      30,
    );
    if (!allowed) {
      this.emitError(
        client,
        'RATE_LIMITED',
        'Too many match requests. Please wait a moment.',
      );
      return;
    }

    await this.startMatchFlow(
      client,
      session,
      dto?.preferredLanguage ?? session.preferredLanguage,
      dto?.requestId,
    );
  }

  @SubscribeMessage(ClientEvents.MATCH_CANCEL)
  async handleMatchCancel(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: MatchCancelDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    await this.matchingService.cancelMatch(
      session.id,
      session.preferredLanguage,
    );
    client.emit(ServerEvents.MATCH_CANCELLED, {
      reason: 'USER_CANCELLED',
      requestId: dto?.requestId,
    });
  }

  @SubscribeMessage(ClientEvents.CHAT_MESSAGE_SEND)
  async handleSendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: SendChatMessageDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    const trimmed = dto.text.trim();
    if (!trimmed) {
      this.emitError(client, 'INVALID_MESSAGE', 'Message cannot be empty');
      return;
    }

    const withinRateLimit = await this.matchingService.checkRateLimit(
      session.id,
      'chat_message',
      20,
      10,
    );
    if (!withinRateLimit) {
      this.emitError(
        client,
        'RATE_LIMITED',
        'You are sending messages too quickly.',
      );
      return;
    }

    const verified = await this.matchingService.verifyRoomMembership(
      dto.roomId,
      session.id,
    );
    if (!verified) {
      this.emitError(
        client,
        'UNAUTHORIZED_ROOM',
        'You are not an active participant in this room',
      );
      return;
    }

    const isDuplicate = await this.matchingService.isDuplicateMessage(
      session.id,
      dto.clientMessageId,
    );
    if (isDuplicate) {
      return;
    }

    await this.presenceService.heartbeat(session.id, client.id);

    const serverTimestamp = new Date().toISOString();
    const messageId = crypto.randomUUID();

    // Ephemeral delivery only — never write message bodies to DB or logs
    this.server
      .to(this.sessionRoom(verified.peerSessionId))
      .emit(ServerEvents.CHAT_MESSAGE_NEW, {
        id: messageId,
        roomId: dto.roomId,
        senderDisplayName: session.displayName,
        text: trimmed,
        sentAt: serverTimestamp,
      });

    client.emit(ServerEvents.CHAT_MESSAGE_ACCEPTED, {
      roomId: dto.roomId,
      messageId,
      clientMessageId: dto.clientMessageId,
      sentAt: serverTimestamp,
    });
  }

  @SubscribeMessage(ClientEvents.CHAT_TYPING)
  async handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: TypingDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    const verified = await this.matchingService.verifyRoomMembership(
      dto.roomId,
      session.id,
    );
    if (!verified) return;

    this.server
      .to(this.sessionRoom(verified.peerSessionId))
      .emit(ServerEvents.CHAT_TYPING, {
        roomId: dto.roomId,
        isTyping: dto.isTyping,
      });
  }

  @SubscribeMessage(ClientEvents.CHAT_LEAVE)
  async handleLeave(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: RoomActionDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    await this.teardownRoom(dto.roomId, session.id, dto.reason ?? 'PEER_LEFT');
  }

  @SubscribeMessage(ClientEvents.CHAT_NEXT)
  async handleNext(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: RoomActionDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    await this.teardownRoom(dto.roomId, session.id, 'NEXT');
    await this.startMatchFlow(
      client,
      session,
      session.preferredLanguage,
      dto.requestId,
    );
  }

  @SubscribeMessage(ClientEvents.CHAT_BLOCK)
  async handleBlock(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: BlockPeerDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    const ended = await this.teardownRoom(dto.roomId, session.id, 'BLOCKED');
    if (ended) {
      await this.matchingService.blockPeer(session.id, ended.peerSessionId);
    }
  }

  @SubscribeMessage(ClientEvents.CHAT_REPORT)
  async handleReport(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: ReportPeerDto,
  ) {
    const session = this.getSession(client);
    if (!session) return;

    const allowed = await this.matchingService.checkRateLimit(
      session.id,
      'chat_report',
      5,
      60,
    );
    if (!allowed) {
      this.emitError(client, 'RATE_LIMITED', 'Report rate limit exceeded');
      return;
    }

    const verified = await this.matchingService.verifyRoomMembership(
      dto.roomId,
      session.id,
    );
    if (!verified) {
      this.emitError(
        client,
        'UNAUTHORIZED_ROOM',
        'Cannot report outside an active room',
      );
      return;
    }

    await this.prisma.client.abuseReport.create({
      data: {
        reporterSessionId: session.id,
        reportedSessionId: verified.peerSessionId,
        roomId: dto.roomId,
        reason: dto.reason,
        description: dto.description?.trim() ?? null,
      },
    });

    await this.teardownRoom(dto.roomId, session.id, 'REPORTED');
  }

  private async startMatchFlow(
    client: Socket,
    session: GuestSessionSummary,
    language?: string | null,
    requestId?: string,
  ) {
    const result = await this.matchingService.enqueueOrMatch(
      session.id,
      session.displayName,
      async (peerSessionId) => {
        const peer = await this.prisma.client.guestSession.findUnique({
          where: { id: peerSessionId },
          select: { displayName: true },
        });
        return peer?.displayName ?? 'Stranger';
      },
      language,
    );

    if (result.status === 'ALREADY_IN_ROOM') {
      this.emitError(
        client,
        'ALREADY_IN_ROOM',
        'You are already in an active chat room',
      );
      return;
    }

    if (result.status === 'QUEUED') {
      client.emit(ServerEvents.MATCH_QUEUED, {
        requestId,
        language: language ?? null,
      });
      return;
    }

    const { roomId, peerSessionId } = result;
    const room = await this.matchingService.getRoom(roomId);
    const roomChannel = this.chatRoom(roomId);

    // Works across all distributed NestJS instances via @socket.io/redis-adapter
    await Promise.all([
      this.server.in(this.sessionRoom(session.id)).socketsJoin(roomChannel),
      this.server.in(this.sessionRoom(peerSessionId)).socketsJoin(roomChannel),
    ]);

    this.server.to(this.sessionRoom(session.id)).emit(ServerEvents.MATCH_FOUND, {
      roomId,
      peerDisplayName: room?.displayNames[peerSessionId] ?? 'Stranger',
      language: room?.language ?? null,
    });

    this.server
      .to(this.sessionRoom(peerSessionId))
      .emit(ServerEvents.MATCH_FOUND, {
        roomId,
        peerDisplayName: session.displayName,
        language: room?.language ?? null,
      });
  }

  private async teardownRoom(
    roomId: string,
    sessionId: string,
    reason: string,
  ) {
    const ended = await this.matchingService.endRoom(roomId, sessionId);
    if (!ended) {
      return null;
    }

    this.server
      .to(this.sessionRoom(ended.peerSessionId))
      .emit(ServerEvents.CHAT_PEER_LEFT, {
        roomId,
        reason,
      });

    this.server.to(this.chatRoom(roomId)).emit(ServerEvents.CHAT_ENDED, {
      roomId,
      reason,
    });

    await this.server
      .in(this.chatRoom(roomId))
      .socketsLeave(this.chatRoom(roomId));

    return ended;
  }

  async disconnectSession(sessionId: string, reason: string): Promise<void> {
    await this.matchingService.cancelMatch(sessionId);
    const activeRoomId = await this.matchingService.getSessionRoomId(sessionId);
    if (activeRoomId) {
      await this.teardownRoom(activeRoomId, sessionId, reason);
    }

    this.server.to(this.sessionRoom(sessionId)).emit(ServerEvents.CHAT_ERROR, {
      code: 'SESSION_RESTRICTED',
      message: reason,
    });

    await this.server.in(this.sessionRoom(sessionId)).disconnectSockets(true);
  }

  private getSession(client: Socket): GuestSessionSummary | null {
    const session = (client.data as SocketSessionData | undefined)?.session;
    if (!session) {
      this.emitError(client, 'UNAUTHORIZED', 'Session not authenticated');
      client.disconnect(true);
      return null;
    }
    return session;
  }

  private emitError(client: Socket, code: string, message: string) {
    client.emit(ServerEvents.CHAT_ERROR, { code, message });
  }

  private sessionRoom(sessionId: string): string {
    return `session:${sessionId}`;
  }

  private chatRoom(roomId: string): string {
    return `room:${roomId}`;
  }

  private extractTokenFromHandshake(client: Socket): string | null {
    const authToken = client.handshake.auth?.token;
    if (typeof authToken === 'string' && authToken.trim()) {
      return authToken.trim();
    }

    const authHeader = client.handshake.headers?.authorization;
    if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
      return authHeader.slice(7).trim();
    }

    const cookieHeader = client.handshake.headers?.cookie;
    if (typeof cookieHeader === 'string') {
      const cookies = cookieHeader.split(';');
      for (const cookie of cookies) {
        const [rawKey, ...rest] = cookie.trim().split('=');
        if (rawKey === GUEST_SESSION_COOKIE && rest.length > 0) {
          return decodeURIComponent(rest.join('='));
        }
      }
    }

    return null;
  }
}
