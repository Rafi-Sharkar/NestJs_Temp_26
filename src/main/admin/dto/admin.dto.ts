import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  AbuseReportStatus,
  AdminRole,
  ModerationActionType,
} from '@prisma';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AdminLoginDto {
  @ApiProperty({ example: 'superadmin@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;
}

export class CreateAdminUserDto {
  @ApiProperty({ example: 'ops@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ minLength: 10 })
  @IsString()
  @MinLength(10)
  @MaxLength(128)
  password: string;

  @ApiProperty({ enum: AdminRole, example: AdminRole.OPERATIONS_ADMIN })
  @IsEnum(AdminRole)
  role: AdminRole;
}

export class UpdateAdminUserDto {
  @ApiPropertyOptional({ enum: AdminRole })
  @IsOptional()
  @IsEnum(AdminRole)
  role?: AdminRole;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class ListReportsQueryDto {
  @ApiPropertyOptional({ enum: AbuseReportStatus })
  @IsOptional()
  @IsEnum(AbuseReportStatus)
  status?: AbuseReportStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  cursor?: string;

  @ApiPropertyOptional({ default: 20, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}

export class UpdateReportStatusDto {
  @ApiProperty({ enum: AbuseReportStatus })
  @IsEnum(AbuseReportStatus)
  status: AbuseReportStatus;
}

export class CreateModerationActionDto {
  @ApiProperty()
  @IsUUID()
  targetSessionId: string;

  @ApiProperty({ enum: ModerationActionType })
  @IsEnum(ModerationActionType)
  action: ModerationActionType;

  @ApiProperty({ maxLength: 500 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  reason: string;

  @ApiPropertyOptional({
    description: 'Duration in hours for TEMP_BAN (default 24h)',
    example: 24,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(8760)
  durationHours?: number;
}
