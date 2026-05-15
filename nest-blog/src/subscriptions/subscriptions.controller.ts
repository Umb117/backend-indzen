import { Controller, Get, Post, Body, Delete, Param, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Get()
  @Render('subscriptions/index')
  async findAll() {
    const subscriptions = await this.subscriptionsService.findAll();
    return { subscriptions, title: 'Подписки' };
  }

  @Post()
  async create(@Body() createSubscriptionDto: CreateSubscriptionDto, @Res() res: Response) {
    await this.subscriptionsService.create(createSubscriptionDto);
    return res.redirect(`/channels/${createSubscriptionDto.channelId}`);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    const subscription = await this.subscriptionsService.findOne(id);
    await this.subscriptionsService.remove(id);
    return res.redirect(`/channels/${subscription.channelId}`);
  }
}
