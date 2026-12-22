import { Request, Response } from 'express';
import { CreateGuestSessionDto, UpdatePreferencesDto } from './dto/guest-session.dto';
import { GuestSessionService } from './guest-session.service';
export declare const GUEST_SESSION_COOKIE = "sc_guest_token";
export declare class GuestSessionController {
    private readonly guestSessionService;
    constructor(guestSessionService: GuestSessionService);
    createGuestSession(dto: CreateGuestSessionDto, req: Request, res: Response): Promise<{
        session: import("./guest-session.service").GuestSessionSummary;
        socketToken: string;
    }>;
    refreshSession(req: Request, res: Response): Promise<{
        session: import("./guest-session.service").GuestSessionSummary;
    }>;
    endSession(req: Request, res: Response): Promise<{
        ended: boolean;
    }>;
    getMe(req: Request): Promise<{
        session: import("./guest-session.service").GuestSessionSummary;
    }>;
    updatePreferences(req: Request, dto: UpdatePreferencesDto): Promise<{
        session: import("./guest-session.service").GuestSessionSummary;
    }>;
    private extractOptionalToken;
    private extractToken;
    private setSessionCookie;
}
