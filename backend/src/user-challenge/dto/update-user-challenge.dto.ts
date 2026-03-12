import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateUserChallengeDto {
  @IsOptional()
  @IsString()
  @MaxLength(128)
  title?: string;
}
