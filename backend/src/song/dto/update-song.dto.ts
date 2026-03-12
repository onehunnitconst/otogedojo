import { IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { Prisma } from '@prisma/client';

export class UpdateSongDto {
  @IsOptional()
  @IsString()
  @MaxLength(256)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(256)
  artist?: string;

  @IsOptional()
  @IsObject()
  metadata?: Prisma.InputJsonValue;
}
