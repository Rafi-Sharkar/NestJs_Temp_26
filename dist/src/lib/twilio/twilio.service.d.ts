import { ConfigService } from '@nestjs/config';
export declare class TwilioService {
    private readonly config;
    private readonly twilio;
    private readonly fromPhone;
    private readonly logger;
    constructor(config: ConfigService);
    sendSms(to: string, title: string, body: string): Promise<void>;
    sendOtpSms(to: string, otp: number): Promise<void>;
}
