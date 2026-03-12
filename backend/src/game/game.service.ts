import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

@Injectable()
export class GameService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.game.findMany({ orderBy: { code: 'asc' } });
  }

  async findOne(code: string) {
    const game = await this.prisma.game.findUnique({ where: { code } });
    if (!game) throw new NotFoundException(`Game "${code}" not found`);
    return game;
  }

  create(dto: CreateGameDto) {
    return this.prisma.game.create({ data: dto });
  }

  async update(code: string, dto: UpdateGameDto) {
    await this.findOne(code);
    return this.prisma.game.update({ where: { code }, data: dto });
  }

  async remove(code: string) {
    await this.findOne(code);
    return this.prisma.game.delete({ where: { code } });
  }
}
