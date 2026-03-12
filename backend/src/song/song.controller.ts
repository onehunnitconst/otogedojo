import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { SongService } from './song.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { SongQueryDto } from './dto/song-query.dto';

@Controller()
export class SongController {
  constructor(private readonly songService: SongService) {}

  @Get('games/:gameCode/songs')
  findByGame(
    @Param('gameCode') gameCode: string,
    @Query() query: SongQueryDto,
  ) {
    return this.songService.findByGame(gameCode, query);
  }

  @Get('songs/:id')
  findOne(@Param('id') id: string) {
    return this.songService.findOne(id);
  }

  @Post('games/:gameCode/songs')
  create(
    @Param('gameCode') gameCode: string,
    @Body() dto: CreateSongDto,
  ) {
    return this.songService.create(gameCode, dto);
  }

  @Patch('songs/:id')
  update(@Param('id') id: string, @Body() dto: UpdateSongDto) {
    return this.songService.update(id, dto);
  }

  @Delete('songs/:id')
  remove(@Param('id') id: string) {
    return this.songService.remove(id);
  }
}
