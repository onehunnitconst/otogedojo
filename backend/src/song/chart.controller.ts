import {
  Body,
  Controller,
  Delete,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ChartService } from './chart.service';
import { CreateChartDto } from './dto/create-chart.dto';
import { UpdateChartDto } from './dto/update-chart.dto';

@Controller()
export class ChartController {
  constructor(private readonly chartService: ChartService) {}

  @Post('songs/:songId/charts')
  create(@Param('songId') songId: string, @Body() dto: CreateChartDto) {
    return this.chartService.create(songId, dto);
  }

  @Patch('charts/:id')
  update(@Param('id') id: string, @Body() dto: UpdateChartDto) {
    return this.chartService.update(id, dto);
  }

  @Delete('charts/:id')
  remove(@Param('id') id: string) {
    return this.chartService.remove(id);
  }
}
