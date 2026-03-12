import { Injectable, NotFoundException } from '@nestjs/common';
import { ChallengeStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { buildPaginatedResponse } from '../common/dto/paginated-response.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CreateUserChallengeDto } from './dto/create-user-challenge.dto';
import { UpdateUserChallengeDto } from './dto/update-user-challenge.dto';
import { ReplaceChallengeItemsDto } from './dto/replace-challenge-items.dto';
import { UpdateItemStatusDto } from './dto/update-item-status.dto';

@Injectable()
export class UserChallengeService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUser(userId: string, query: PaginationQueryDto) {
    const where = { userId };
    const [data, total] = await Promise.all([
      this.prisma.userChallenge.findMany({
        where,
        include: {
          _count: { select: { items: true } },
          template: { select: { id: true, title: true } },
        },
        skip: query.skip,
        take: query.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.userChallenge.count({ where }),
    ]);

    return buildPaginatedResponse(data, total, query.page, query.limit);
  }

  async findOne(id: string) {
    const challenge = await this.prisma.userChallenge.findUnique({
      where: { id },
      include: {
        items: {
          include: { chart: { include: { song: true } } },
          orderBy: { sortOrder: 'asc' },
        },
        template: { select: { id: true, title: true } },
      },
    });
    if (!challenge)
      throw new NotFoundException(`UserChallenge "${id}" not found`);
    return challenge;
  }

  create(userId: string, dto: CreateUserChallengeDto) {
    return this.prisma.userChallenge.create({
      data: {
        userId,
        title: dto.title,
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

  async update(id: string, dto: UpdateUserChallengeDto) {
    await this.findOne(id);
    return this.prisma.userChallenge.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.userChallenge.delete({ where: { id } });
  }

  async replaceItems(id: string, dto: ReplaceChallengeItemsDto) {
    await this.findOne(id);

    return this.prisma.$transaction(async (tx) => {
      await tx.userChallengeItem.deleteMany({
        where: { challengeId: id },
      });
      await tx.userChallengeItem.createMany({
        data: dto.items.map((item, index) => ({
          challengeId: id,
          chartId: item.chartId,
          goalType: item.goalType,
          goalValue: item.goalValue,
          sortOrder: item.sortOrder ?? index,
        })),
      });
      return tx.userChallenge.findUnique({
        where: { id },
        include: { items: { orderBy: { sortOrder: 'asc' } } },
      });
    });
  }

  async updateItemStatus(itemId: string, dto: UpdateItemStatusDto) {
    const item = await this.prisma.userChallengeItem.findUnique({
      where: { id: itemId },
    });
    if (!item)
      throw new NotFoundException(
        `UserChallengeItem "${itemId}" not found`,
      );

    return this.prisma.userChallengeItem.update({
      where: { id: itemId },
      data: {
        status: dto.status,
        completedAt:
          dto.status === ChallengeStatus.COMPLETED ? new Date() : null,
      },
    });
  }
}
