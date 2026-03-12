import { Module } from '@nestjs/common';
import { SongController } from './song.controller';
import { ChartController } from './chart.controller';
import { SongService } from './song.service';
import { ChartService } from './chart.service';

@Module({
  controllers: [SongController, ChartController],
  providers: [SongService, ChartService],
})
export class SongModule {}
