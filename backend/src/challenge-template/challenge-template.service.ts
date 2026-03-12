import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { buildPaginatedResponse } from '../common/dto/paginated-response.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CreateChallengeTemplateDto } from './dto/create-challenge-template.dto';
import { UpdateChallengeTemplateDto } from './dto/update-challenge-template.dto';
import { ReplaceTemplateItemsDto } from './dto/replace-template-items.dto';
import { AdoptTemplateDto } from './dto/adopt-template.dto';

@Injectable()
export class ChallengeTemplateService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: PaginationQueryDto) {
    const [data, total] = await Promise.all([
      this.prisma.challengeTemplate.findMany({
        include: {
          author: { select: { id: true, nickname: true } },
          _count: { select: { items: true } },
        },
        skip: query.skip,
        take: query.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.challengeTemplate.count(),
    ]);

    return buildPaginatedResponse(data, total, query.page, query.limit);
  }

  async findOne(id: string) {
    const template = await this.prisma.challengeTemplate.findUnique({
      where: { id },
      include: {
        author: { select: { id: true, nickname: true } },
        items: {
          include: {
            chart: { include: { song: true } },
          },
          orderBy: { sortOrder: 'asc' },
        },
      },
    });
    if (!template)
      throw new NotFoundException(`ChallengeTemplate "${id}" not found`);
    return template;
  }

  create(dto: CreateChallengeTemplateDto) {
    return this.prisma.challengeTemplate.create({
      data: {
        authorId: dto.authorId,
        title: dto.title,
        description: dto.description,
        items: {
          create: dto.items.map((item, index) => ({
            chartId: item.chartId,
            goalType: item.goalType,
            goalValue: item.goalValue,
            sortOrder: item.sortOrder ?? index,
          })),
        },
      },
      include: {
        items: { orderBy: { sortOrder: 'asc' } },
      },
    });
  }

  async update(id: string, dto: UpdateChallengeTemplateDto) {
    await this.findOne(id);
    return this.prisma.challengeTemplate.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.challengeTemplate.delete({ where: { id } });
  }

  async replaceItems(id: string, dto: ReplaceTemplateItemsDto) {
    await this.findOne(id);

    return this.prisma.$transaction(async (tx) => {
      await tx.challengeTemplateItem.deleteMany({
        where: { templateId: id },
      });
      await tx.challengeTemplateItem.createMany({
        data: dto.items.map((item, index) => ({
          templateId: id,
          chartId: item.chartId,
          goalType: item.goalType,
          goalValue: item.goalValue,
          sortOrder: item.sortOrder ?? index,
        })),
      });
      return tx.challengeTemplate.findUnique({
        where: { id },
        include: { items: { orderBy: { sortOrder: 'asc' } } },
      });
    });
  }

  async adopt(id: string, dto: AdoptTemplateDto) {
    const template = await this.findOne(id);

    return this.prisma.userChallenge.create({
      data: {
        userId: dto.userId,
        templateId: id,
        title: dto.title ?? template.title,
        items: {
          create: template.items.map((item) => ({
            chartId: item.chartId,
            goalType: item.goalType,
            goalValue: item.goalValue,
            sortOrder: item.sortOrder,
          })),
        },
      },
      include: {
        items: { orderBy: { sortOrder: 'asc' } },
      },
    });
  }
}
