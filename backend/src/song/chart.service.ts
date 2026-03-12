import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChartDto } from './dto/create-chart.dto';
import { UpdateChartDto } from './dto/update-chart.dto';

@Injectable()
export class ChartService {
  constructor(private readonly prisma: PrismaService) {}

  create(songId: string, dto: CreateChartDto) {
    return this.prisma.chart.create({
      data: { ...dto, songId },
    });
  }

  async update(id: string, dto: UpdateChartDto) {
    await this.ensureExists(id);
    return this.prisma.chart.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    return this.prisma.chart.delete({ where: { id } });
  }

  private async ensureExists(id: string) {
    const chart = await this.prisma.chart.findUnique({ where: { id } });
    if (!chart) throw new NotFoundException(`Chart "${id}" not found`);
    return chart;
  }
}
