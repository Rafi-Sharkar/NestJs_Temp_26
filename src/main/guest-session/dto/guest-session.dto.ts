import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateGuestSessionDto {
  @ApiProperty({
    description: 'User confirms they meet the 18+ age policy',
    example: true,
  })
  @IsBoolean()
  acceptAgeGate: boolean;

  @ApiPropertyOptional({
    description: 'Preferred language ISO code',
    example: 'en',
  })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  preferredLanguage?: string;

  @ApiPropertyOptional({
    description: 'Optional country code',
    example: 'BD',
  })
  @IsOptional()
  @IsString()
  @MaxLength(8)
  countryCode?: string;

  @ApiPropertyOptional({
    description: 'Optional interest slugs',
    example: ['music', 'tech'],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @MaxLength(40, { each: true })
  interestSlugs?: string[];
}

export class UpdatePreferencesDto {
  @ApiPropertyOptional({
    description: 'Preferred language ISO code',
    example: 'bn',
  })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  preferredLanguage?: string;

  @ApiPropertyOptional({
    description: 'Optional country code',
    example: 'BD',
  })
  @IsOptional()
  @IsString()
  @MaxLength(8)
  countryCode?: string;

  @ApiPropertyOptional({
    description: 'Optional interest slugs',
    example: ['gaming', 'movies'],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @MaxLength(40, { each: true })
  interestSlugs?: string[];
}
