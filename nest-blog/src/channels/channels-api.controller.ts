import { Controller, Post, Patch, Delete, Get, Body, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ChannelsService } from './channels.service';
import { CreateChannelDto } from './dto/create-channel.dto'; 
import { UpdateChannelDto } from './dto/update-channel.dto';

@ApiTags('Channels API')
@Controller('api/channels')
export class ChannelsApiController {
  constructor(private readonly channelsService: ChannelsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список всех каналов с пагинацией' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.channelsService.findAll({ page: +page, limit: +limit });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить информацию о конкретном канале' })
  @ApiResponse({ status: 200, description: 'Данные канала' })
  @ApiResponse({ status: 404, description: 'Канал не найден' })
  async findOne(@Param('id') id: string) {
    return this.channelsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новый канал' })
  @ApiResponse({ status: 201, description: 'Канал успешно создан', type: CreateChannelDto })
  async create(@Body() createChannelDto: CreateChannelDto) {
    return this.channelsService.create(createChannelDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить данные канала' })
  async update(@Param('id') id: string, @Body() updateChannelDto: UpdateChannelDto) {
    return this.channelsService.update(id, updateChannelDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить канал' })
  async remove(@Param('id') id: string) {
    return this.channelsService.remove(id);
  }
}
