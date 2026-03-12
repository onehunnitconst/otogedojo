import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateChartDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  difficulty: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(16)
  level: string;
}
