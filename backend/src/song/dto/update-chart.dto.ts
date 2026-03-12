import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateChartDto {
  @IsOptional()
  @IsString()
  @MaxLength(32)
  difficulty?: string;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  level?: string;
}
