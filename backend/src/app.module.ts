import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { GameModule } from './game/game.module';
import { SongModule } from './song/song.module';
import { UserModule } from './user/user.module';
import { ChallengeTemplateModule } from './challenge-template/challenge-template.module';
import { UserChallengeModule } from './user-challenge/user-challenge.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    PrismaModule,
    GameModule,
    SongModule,
    UserModule,
    ChallengeTemplateModule,
    UserChallengeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
