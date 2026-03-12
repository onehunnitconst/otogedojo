import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class AdoptTemplateDto {
  @IsUUID()
  userId: string;

  @IsOptional()
  @IsString()
  @MaxLength(128)
  title?: string;
}
