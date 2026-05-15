import { Module } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionsController } from './subscriptions.controller';
import { PrismaService } from '../prisma.service';
import { EventsModule } from '../events/events.module';
import { SubscriptionsApiController } from './subscriptions-api.controller';
import { SubscriptionsResolver } from './subscriptions.resolver';
import { ChannelsModule } from '../channels/channels.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [EventsModule, ChannelsModule, UsersModule],
  controllers: [SubscriptionsController, SubscriptionsApiController],
  providers: [SubscriptionsService, PrismaService, SubscriptionsResolver],
  exports: [SubscriptionsService],
})
export class SubscriptionsModule {}
