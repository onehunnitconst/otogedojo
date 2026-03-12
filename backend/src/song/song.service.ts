import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { buildPaginatedResponse } from '../common/dto/paginated-response.dto';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { SongQueryDto } from './dto/song-query.dto';

@Injectable()
export class SongService {
  constructor(private readonly prisma: PrismaService) {}

  async findByGame(gameCode: string, query: SongQueryDto) {
    const where: Prisma.SongWhereInput = { gameCode };

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { artist: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.song.findMany({
        where,
        include: { charts: true },
        skip: query.skip,
        take: query.limit,
        orderBy: { title: 'asc' },
      }),
      this.prisma.song.count({ where }),
    ]);

    return buildPaginatedResponse(data, total, query.page, query.limit);
  }

  async findOne(id: string) {
    const song = await this.prisma.song.findUnique({
      where: { id },
      include: { charts: { orderBy: { difficulty: 'asc' } }, game: true },
    });
    if (!song) throw new NotFoundException(`Song "${id}" not found`);
    return song;
  }

  create(gameCode: string, dto: CreateSongDto) {
    return this.prisma.song.create({
      data: { ...dto, gameCode },
      include: { charts: true },
    });
  }

  async update(id: string, dto: UpdateSongDto) {
    await this.findOne(id);
    return this.prisma.song.update({
      where: { id },
      data: dto,
      include: { charts: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.song.delete({ where: { id } });
  }
}
