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
import { ChallengeTemplateService } from './challenge-template.service';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CreateChallengeTemplateDto } from './dto/create-challenge-template.dto';
import { UpdateChallengeTemplateDto } from './dto/update-challenge-template.dto';
import { ReplaceTemplateItemsDto } from './dto/replace-template-items.dto';
import { AdoptTemplateDto } from './dto/adopt-template.dto';

@Controller('challenge-templates')
export class ChallengeTemplateController {
  constructor(private readonly service: ChallengeTemplateService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateChallengeTemplateDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateChallengeTemplateDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Put(':id/items')
  replaceItems(
    @Param('id') id: string,
    @Body() dto: ReplaceTemplateItemsDto,
  ) {
    return this.service.replaceItems(id, dto);
  }

  @Post(':id/adopt')
  adopt(@Param('id') id: string, @Body() dto: AdoptTemplateDto) {
    return this.service.adopt(id, dto);
  }
}
