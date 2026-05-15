import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import { PrismaService } from '../prisma.service';
import { EventsModule } from '../events/events.module';
import { CommentsApiController } from './comments-api.controller';
import { CommentsResolver } from './comments.resolver';

@Module({
  imports: [EventsModule],
  controllers: [CommentsController, CommentsApiController],
  providers: [CommentsService, PrismaService, CommentsResolver],
  exports: [CommentsService],
})
export class CommentsModule {}
