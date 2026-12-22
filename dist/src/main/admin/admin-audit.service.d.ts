import { PrismaService } from "../../lib/prisma/prisma.service";
export declare class AdminAuditService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    log(params: {
        adminId: string;
        action: string;
        targetType: string;
        targetId?: string;
        metadata?: Record<string, unknown>;
    }): Promise<void>;
    listLogs(limit?: number, cursor?: string): Promise<{
        data: ({
            admin: {
                id: string;
                email: string;
                role: import("@prisma").AdminRole;
            };
        } & {
            id: string;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
            createdAt: Date;
            action: string;
            targetType: string;
            targetId: string | null;
            adminId: string;
        })[];
        nextCursor: string | null;
    }>;
}
