"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var StrangerChatGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrangerChatGateway = void 0;
const prisma_service_1 = require("../../lib/prisma/prisma.service");
const common_1 = require("@nestjs/common");
const websockets_1 = require("@nestjs/websockets");
const crypto = __importStar(require("crypto"));
const socket_io_1 = require("socket.io");
const guest_session_controller_1 = require("../guest-session/guest-session.controller");
const guest_session_service_1 = require("../guest-session/guest-session.service");
const presence_service_1 = require("../guest-session/presence.service");
const socket_events_dto_1 = require("./dto/socket-events.dto");
const matching_service_1 = require("./matching.service");
const stranger_chat_types_1 = require("./stranger-chat.types");
let StrangerChatGateway = StrangerChatGateway_1 = class StrangerChatGateway {
    guestSessionService;
    presenceService;
    matchingService;
    prisma;
    server;
    logger = new common_1.Logger(StrangerChatGateway_1.name);
    constructor(guestSessionService, presenceService, matchingService, prisma) {
        this.guestSessionService = guestSessionService;
        this.presenceService = presenceService;
        this.matchingService = matchingService;
        this.prisma = prisma;
    }
    async handleConnection(client) {
        try {
            const rawToken = this.extractTokenFromHandshake(client);
            if (!rawToken) {
                this.emitError(client, 'UNAUTHORIZED', 'Missing session token');
                client.disconnect(true);
                return;
            }
            const session = await this.guestSessionService.validateToken(rawToken);
            const { allowed } = await this.presenceService.registerSocket(session.id, client.id);
            if (!allowed) {
                this.emitError(client, 'CONNECTION_LIMIT', 'Too many active tabs for this session');
                client.disconnect(true);
                return;
            }
            client.data.session = session;
            await client.join(this.sessionRoom(session.id));
            const activeRoomId = await this.matchingService.getSessionRoomId(session.id);
            let activeRoomSummary = null;
            if (activeRoomId) {
                const verified = await this.matchingService.verifyRoomMembership(activeRoomId, session.id);
                if (verified) {
                    await client.join(this.chatRoom(activeRoomId));
                    activeRoomSummary = {
                        roomId: activeRoomId,
                        peerDisplayName: verified.room.displayNames[verified.peerSessionId] ?? 'Stranger',
                    };
                }
            }
            client.emit(stranger_chat_types_1.ServerEvents.SESSION_READY, {
                session,
                activeRoom: activeRoomSummary,
            });
            const onlineCount = await this.presenceService.getApproximateOnlineCount();
            this.server.emit(stranger_chat_types_1.ServerEvents.PRESENCE_UPDATE, { onlineCount });
        }
        catch (err) {
            this.emitError(client, 'AUTH_FAILED', err instanceof Error ? err.message : 'Authentication failed');
            client.disconnect(true);
        }
    }
    async handleDisconnect(client) {
        const { sessionId, remainingSockets } = await this.presenceService.unregisterSocket(client.id);
        if (!sessionId || remainingSockets > 0) {
            return;
        }
        const session = client.data?.session;
        await this.matchingService.cancelMatch(sessionId, session?.preferredLanguage);
        const activeRoomId = await this.matchingService.getSessionRoomId(sessionId);
        if (activeRoomId) {
            const ended = await this.matchingService.endRoom(activeRoomId, sessionId);
            if (ended) {
                this.server
                    .to(this.sessionRoom(ended.peerSessionId))
                    .emit(stranger_chat_types_1.ServerEvents.CHAT_PEER_LEFT, {
                    roomId: activeRoomId,
                    reason: 'DISCONNECT',
                });
                this.server
                    .to(this.chatRoom(activeRoomId))
                    .emit(stranger_chat_types_1.ServerEvents.CHAT_ENDED, {
                    roomId: activeRoomId,
                    reason: 'DISCONNECT',
                });
                await this.server
                    .in(this.chatRoom(activeRoomId))
                    .socketsLeave(this.chatRoom(activeRoomId));
            }
        }
        const onlineCount = await this.presenceService.getApproximateOnlineCount();
        this.server.emit(stranger_chat_types_1.ServerEvents.PRESENCE_UPDATE, { onlineCount });
    }
    async handleSessionResume(client) {
        const session = this.getSession(client);
        if (!session)
            return;
        await this.presenceService.heartbeat(session.id, client.id);
        const activeRoomId = await this.matchingService.getSessionRoomId(session.id);
        let activeRoomSummary = null;
        if (activeRoomId) {
            const verified = await this.matchingService.verifyRoomMembership(activeRoomId, session.id);
            if (verified) {
                await client.join(this.chatRoom(activeRoomId));
                activeRoomSummary = {
                    roomId: activeRoomId,
                    peerDisplayName: verified.room.displayNames[verified.peerSessionId] ?? 'Stranger',
                };
            }
        }
        client.emit(stranger_chat_types_1.ServerEvents.SESSION_READY, {
            session,
            activeRoom: activeRoomSummary,
        });
    }
    async handleMatchStart(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        const allowed = await this.matchingService.checkRateLimit(session.id, 'match_start', 10, 30);
        if (!allowed) {
            this.emitError(client, 'RATE_LIMITED', 'Too many match requests. Please wait a moment.');
            return;
        }
        await this.startMatchFlow(client, session, dto?.preferredLanguage ?? session.preferredLanguage, dto?.requestId);
    }
    async handleMatchCancel(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        await this.matchingService.cancelMatch(session.id, session.preferredLanguage);
        client.emit(stranger_chat_types_1.ServerEvents.MATCH_CANCELLED, {
            reason: 'USER_CANCELLED',
            requestId: dto?.requestId,
        });
    }
    async handleSendMessage(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        const trimmed = dto.text.trim();
        if (!trimmed) {
            this.emitError(client, 'INVALID_MESSAGE', 'Message cannot be empty');
            return;
        }
        const withinRateLimit = await this.matchingService.checkRateLimit(session.id, 'chat_message', 20, 10);
        if (!withinRateLimit) {
            this.emitError(client, 'RATE_LIMITED', 'You are sending messages too quickly.');
            return;
        }
        const verified = await this.matchingService.verifyRoomMembership(dto.roomId, session.id);
        if (!verified) {
            this.emitError(client, 'UNAUTHORIZED_ROOM', 'You are not an active participant in this room');
            return;
        }
        const isDuplicate = await this.matchingService.isDuplicateMessage(session.id, dto.clientMessageId);
        if (isDuplicate) {
            return;
        }
        await this.presenceService.heartbeat(session.id, client.id);
        const serverTimestamp = new Date().toISOString();
        const messageId = crypto.randomUUID();
        this.server
            .to(this.sessionRoom(verified.peerSessionId))
            .emit(stranger_chat_types_1.ServerEvents.CHAT_MESSAGE_NEW, {
            id: messageId,
            roomId: dto.roomId,
            senderDisplayName: session.displayName,
            text: trimmed,
            sentAt: serverTimestamp,
        });
        client.emit(stranger_chat_types_1.ServerEvents.CHAT_MESSAGE_ACCEPTED, {
            roomId: dto.roomId,
            messageId,
            clientMessageId: dto.clientMessageId,
            sentAt: serverTimestamp,
        });
    }
    async handleTyping(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        const verified = await this.matchingService.verifyRoomMembership(dto.roomId, session.id);
        if (!verified)
            return;
        this.server
            .to(this.sessionRoom(verified.peerSessionId))
            .emit(stranger_chat_types_1.ServerEvents.CHAT_TYPING, {
            roomId: dto.roomId,
            isTyping: dto.isTyping,
        });
    }
    async handleLeave(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        await this.teardownRoom(dto.roomId, session.id, dto.reason ?? 'PEER_LEFT');
    }
    async handleNext(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        await this.teardownRoom(dto.roomId, session.id, 'NEXT');
        await this.startMatchFlow(client, session, session.preferredLanguage, dto.requestId);
    }
    async handleBlock(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        const ended = await this.teardownRoom(dto.roomId, session.id, 'BLOCKED');
        if (ended) {
            await this.matchingService.blockPeer(session.id, ended.peerSessionId);
        }
    }
    async handleReport(client, dto) {
        const session = this.getSession(client);
        if (!session)
            return;
        const allowed = await this.matchingService.checkRateLimit(session.id, 'chat_report', 5, 60);
        if (!allowed) {
            this.emitError(client, 'RATE_LIMITED', 'Report rate limit exceeded');
            return;
        }
        const verified = await this.matchingService.verifyRoomMembership(dto.roomId, session.id);
        if (!verified) {
            this.emitError(client, 'UNAUTHORIZED_ROOM', 'Cannot report outside an active room');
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
    async startMatchFlow(client, session, language, requestId) {
        const result = await this.matchingService.enqueueOrMatch(session.id, session.displayName, async (peerSessionId) => {
            const peer = await this.prisma.client.guestSession.findUnique({
                where: { id: peerSessionId },
                select: { displayName: true },
            });
            return peer?.displayName ?? 'Stranger';
        }, language);
        if (result.status === 'ALREADY_IN_ROOM') {
            this.emitError(client, 'ALREADY_IN_ROOM', 'You are already in an active chat room');
            return;
        }
        if (result.status === 'QUEUED') {
            client.emit(stranger_chat_types_1.ServerEvents.MATCH_QUEUED, {
                requestId,
                language: language ?? null,
            });
            return;
        }
        const { roomId, peerSessionId } = result;
        const room = await this.matchingService.getRoom(roomId);
        const roomChannel = this.chatRoom(roomId);
        await Promise.all([
            this.server.in(this.sessionRoom(session.id)).socketsJoin(roomChannel),
            this.server.in(this.sessionRoom(peerSessionId)).socketsJoin(roomChannel),
        ]);
        this.server.to(this.sessionRoom(session.id)).emit(stranger_chat_types_1.ServerEvents.MATCH_FOUND, {
            roomId,
            peerDisplayName: room?.displayNames[peerSessionId] ?? 'Stranger',
            language: room?.language ?? null,
        });
        this.server
            .to(this.sessionRoom(peerSessionId))
            .emit(stranger_chat_types_1.ServerEvents.MATCH_FOUND, {
            roomId,
            peerDisplayName: session.displayName,
            language: room?.language ?? null,
        });
    }
    async teardownRoom(roomId, sessionId, reason) {
        const ended = await this.matchingService.endRoom(roomId, sessionId);
        if (!ended) {
            return null;
        }
        this.server
            .to(this.sessionRoom(ended.peerSessionId))
            .emit(stranger_chat_types_1.ServerEvents.CHAT_PEER_LEFT, {
            roomId,
            reason,
        });
        this.server.to(this.chatRoom(roomId)).emit(stranger_chat_types_1.ServerEvents.CHAT_ENDED, {
            roomId,
            reason,
        });
        await this.server
            .in(this.chatRoom(roomId))
            .socketsLeave(this.chatRoom(roomId));
        return ended;
    }
    async disconnectSession(sessionId, reason) {
        await this.matchingService.cancelMatch(sessionId);
        const activeRoomId = await this.matchingService.getSessionRoomId(sessionId);
        if (activeRoomId) {
            await this.teardownRoom(activeRoomId, sessionId, reason);
        }
        this.server.to(this.sessionRoom(sessionId)).emit(stranger_chat_types_1.ServerEvents.CHAT_ERROR, {
            code: 'SESSION_RESTRICTED',
            message: reason,
        });
        await this.server.in(this.sessionRoom(sessionId)).disconnectSockets(true);
    }
    getSession(client) {
        const session = client.data?.session;
        if (!session) {
            this.emitError(client, 'UNAUTHORIZED', 'Session not authenticated');
            client.disconnect(true);
            return null;
        }
        return session;
    }
    emitError(client, code, message) {
        client.emit(stranger_chat_types_1.ServerEvents.CHAT_ERROR, { code, message });
    }
    sessionRoom(sessionId) {
        return `session:${sessionId}`;
    }
    chatRoom(roomId) {
        return `room:${roomId}`;
    }
    extractTokenFromHandshake(client) {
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
                if (rawKey === guest_session_controller_1.GUEST_SESSION_COOKIE && rest.length > 0) {
                    return decodeURIComponent(rest.join('='));
                }
            }
        }
        return null;
    }
};
exports.StrangerChatGateway = StrangerChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], StrangerChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.SESSION_RESUME),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleSessionResume", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.MATCH_START),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.MatchStartDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleMatchStart", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.MATCH_CANCEL),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.MatchCancelDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleMatchCancel", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.CHAT_MESSAGE_SEND),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.SendChatMessageDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleSendMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.CHAT_TYPING),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.TypingDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleTyping", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.CHAT_LEAVE),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.RoomActionDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleLeave", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.CHAT_NEXT),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.RoomActionDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleNext", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.CHAT_BLOCK),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.BlockPeerDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleBlock", null);
__decorate([
    (0, websockets_1.SubscribeMessage)(stranger_chat_types_1.ClientEvents.CHAT_REPORT),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        socket_events_dto_1.ReportPeerDto]),
    __metadata("design:returntype", Promise)
], StrangerChatGateway.prototype, "handleReport", null);
exports.StrangerChatGateway = StrangerChatGateway = StrangerChatGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        transports: ['websocket', 'polling'],
    }),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    })),
    __metadata("design:paramtypes", [guest_session_service_1.GuestSessionService,
        presence_service_1.PresenceService,
        matching_service_1.MatchingService,
        prisma_service_1.PrismaService])
], StrangerChatGateway);
//# sourceMappingURL=stranger-chat.gateway.js.map