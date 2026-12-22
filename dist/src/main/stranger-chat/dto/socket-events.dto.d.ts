import { AbuseReportReason } from "../../../../prisma/generated/client";
export declare class MatchStartDto {
    preferredLanguage?: string;
    requestId?: string;
}
export declare class MatchCancelDto {
    requestId?: string;
}
export declare class SendChatMessageDto {
    roomId: string;
    clientMessageId: string;
    text: string;
}
export declare class TypingDto {
    roomId: string;
    isTyping: boolean;
}
export declare class RoomActionDto {
    roomId: string;
    reason?: string;
    requestId?: string;
}
export declare class ReportPeerDto {
    roomId: string;
    reason: AbuseReportReason;
    description?: string;
}
export declare class BlockPeerDto {
    roomId: string;
}
