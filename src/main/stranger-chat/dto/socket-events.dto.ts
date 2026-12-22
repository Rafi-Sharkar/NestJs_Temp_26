import { AbuseReportReason } from '@prisma';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class MatchStartDto {
  @IsOptional()
  @IsString()
  @MaxLength(16)
  preferredLanguage?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  requestId?: string;
}

export class MatchCancelDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  requestId?: string;
}

export class SendChatMessageDto {
  @IsUUID()
  roomId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  clientMessageId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  text: string;
}

export class TypingDto {
  @IsUUID()
  roomId: string;

  @IsBoolean()
  isTyping: boolean;
}

export class RoomActionDto {
  @IsUUID()
  roomId: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  reason?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  requestId?: string;
}

export class ReportPeerDto {
  @IsUUID()
  roomId: string;

  @IsEnum(AbuseReportReason)
  reason: AbuseReportReason;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;
}

export class BlockPeerDto {
  @IsUUID()
  roomId: string;
}
