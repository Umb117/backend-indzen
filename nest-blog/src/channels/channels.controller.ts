import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { ChannelsService } from './channels.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('channels')
export class ChannelsController {
  constructor(private readonly channelsService: ChannelsService) {}

  @Get()
  @Render('channels/index')
  async findAll() {
    const channels = await this.channelsService.findAll();
    return { channels, title: 'Все каналы' };
  }

  @Get('add')
  @Render('channels/create')
  createForm() {
    return { title: 'Создать канал' };
  }

  @Post()
  async create(@Body() createChannelDto: CreateChannelDto, @Res() res: Response) {
    await this.channelsService.create(createChannelDto);
    return res.redirect('/channels');
  }

  @Get(':id')
  @Render('channels/show')
  async findOne(@Param('id') id: string) {
    const channel = await this.channelsService.findOne(id);
    return { channel, title: channel.name };
  }

  @Get(':id/edit')
  @Render('channels/edit')
  async updateForm(@Param('id') id: string) {
    const channel = await this.channelsService.findOne(id);
    return { channel, title: `Редактировать: ${channel.name}` };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateChannelDto: UpdateChannelDto,
    @Res() res: Response,
  ) {
    await this.channelsService.update(id, updateChannelDto);
    return res.redirect(`/channels/${id}`);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    await this.channelsService.remove(id);
    return res.redirect('/channels');
  }
}
