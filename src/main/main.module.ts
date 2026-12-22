import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { GuestSessionModule } from './guest-session/guest-session.module';
import { HealthModule } from './health/health.module';
import { StrangerChatModule } from './stranger-chat/stranger-chat.module';
import { VpsFileUploadModule } from './vps-fileupload/vps-fileupload.module';

@Module({
  imports: [
    HealthModule,
    GuestSessionModule,
    StrangerChatModule,
    AdminModule,
    VpsFileUploadModule,
  ],
})
export class MainModule {}
