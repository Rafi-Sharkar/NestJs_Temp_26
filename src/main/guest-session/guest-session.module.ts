import { Module } from '@nestjs/common';
import { GuestSessionController } from './guest-session.controller';
import { GuestSessionService } from './guest-session.service';
import { PresenceService } from './presence.service';

@Module({
  controllers: [GuestSessionController],
  providers: [GuestSessionService, PresenceService],
  exports: [GuestSessionService, PresenceService],
})
export class GuestSessionModule {}
