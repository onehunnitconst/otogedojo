import { Module } from '@nestjs/common';
import { ChallengeTemplateController } from './challenge-template.controller';
import { ChallengeTemplateService } from './challenge-template.service';

@Module({
  controllers: [ChallengeTemplateController],
  providers: [ChallengeTemplateService],
})
export class ChallengeTemplateModule {}
