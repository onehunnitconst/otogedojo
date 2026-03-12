import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateGameDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  name?: string;
}
