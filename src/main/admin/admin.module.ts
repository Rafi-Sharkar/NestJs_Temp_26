import { Module } from '@nestjs/common';
import { GuestSessionModule } from '../guest-session/guest-session.module';
import { StrangerChatModule } from '../stranger-chat/stranger-chat.module';
import { AdminAuditService } from './admin-audit.service';
import { AdminAuthService } from './admin-auth.service';
import { AdminController } from './admin.controller';
import { AdminModerationService } from './admin-moderation.service';
import { AdminAuthGuard } from './guards/admin-auth.guard';

@Module({
  imports: [GuestSessionModule, StrangerChatModule],
  controllers: [AdminController],
  providers: [
    AdminAuditService,
    AdminAuthService,
    AdminModerationService,
    AdminAuthGuard,
  ],
})
export class AdminModule {}
