import { Controller, Post, Body, Get, Delete, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';

@ApiTags('Subscriptions API')
@Controller('api/subscriptions')
export class SubscriptionsApiController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  @ApiOperation({ summary: 'Подписаться на канал' })
  @ApiResponse({ status: 201, description: 'Подписка оформлена' })
  @ApiResponse({ status: 400, description: 'Ошибка валидации' })
  async create(@Body() createDto: CreateSubscriptionDto) {
    return this.subscriptionsService.subscribe(createDto);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Получить все подписки пользователя' })
  async findByUser(@Param('userId') userId: string) {
    return this.subscriptionsService.findAllByUser(userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Отписаться (удалить подписку)' })
  @ApiResponse({ status: 200, description: 'Вы успешно отписались' })
  async remove(@Param('id') id: string) {
    return this.subscriptionsService.remove(id);
  }
}

