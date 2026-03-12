import { IsEnum } from 'class-validator';
import { ChallengeStatus } from '@prisma/client';

export class UpdateItemStatusDto {
  @IsEnum(ChallengeStatus)
  status: ChallengeStatus;
}
