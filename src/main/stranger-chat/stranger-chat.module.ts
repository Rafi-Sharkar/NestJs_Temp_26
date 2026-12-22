import { Module } from '@nestjs/common';
import { GuestSessionModule } from '../guest-session/guest-session.module';
import { MatchingService } from './matching.service';
import { StrangerChatGateway } from './stranger-chat.gateway';

@Module({
  imports: [GuestSessionModule],
  providers: [MatchingService, StrangerChatGateway],
  exports: [MatchingService, StrangerChatGateway],
})
export class StrangerChatModule {}
