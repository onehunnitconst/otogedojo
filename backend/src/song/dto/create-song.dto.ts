import { IsNotEmpty, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { Prisma } from '@prisma/client';

export class CreateSongDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  artist: string;

  @IsOptional()
  @IsObject()
  metadata?: Prisma.InputJsonValue;
}
