import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UserChallengeService } from './user-challenge.service';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CreateUserChallengeDto } from './dto/create-user-challenge.dto';
import { UpdateUserChallengeDto } from './dto/update-user-challenge.dto';
import { ReplaceChallengeItemsDto } from './dto/replace-challenge-items.dto';
import { UpdateItemStatusDto } from './dto/update-item-status.dto';

@Controller()
export class UserChallengeController {
  constructor(private readonly service: UserChallengeService) {}

  @Get('users/:userId/challenges')
  findByUser(
    @Param('userId') userId: string,
    @Query() query: PaginationQueryDto,
  ) {
    return this.service.findByUser(userId, query);
  }

  @Get('user-challenges/:id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post('users/:userId/challenges')
  create(
    @Param('userId') userId: string,
    @Body() dto: CreateUserChallengeDto,
  ) {
    return this.service.create(userId, dto);
  }

  @Patch('user-challenges/:id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUserChallengeDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete('user-challenges/:id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Put('user-challenges/:id/items')
  replaceItems(
    @Param('id') id: string,
    @Body() dto: ReplaceChallengeItemsDto,
  ) {
    return this.service.replaceItems(id, dto);
  }

  @Patch('user-challenge-items/:id/status')
  updateItemStatus(
    @Param('id') id: string,
    @Body() dto: UpdateItemStatusDto,
  ) {
    return this.service.updateItemStatus(id, dto);
  }
}
