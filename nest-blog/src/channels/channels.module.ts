import { Module } from '@nestjs/common';
import { ChannelsService } from './channels.service';
import { ChannelsController } from './channels.controller';
import { PrismaService } from '../prisma.service';
import { ChannelsResolver } from './channels.resolver';
import { EventsModule } from '../events/events.module';
import { ChannelsApiController } from './channels-api.controller';

@Module({
  imports: [EventsModule],
  controllers: [ChannelsController, ChannelsApiController],
  providers: [ChannelsService, PrismaService, ChannelsResolver],
  exports: [ChannelsService],
})
export class ChannelsModule {}
