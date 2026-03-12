import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateChallengeTemplateDto {
  @IsOptional()
  @IsString()
  @MaxLength(128)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1024)
  description?: string;
}
