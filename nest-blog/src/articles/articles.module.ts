import { Module } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticlesController } from './articles.controller';
import { PrismaService } from '../prisma.service';
import { EventsModule } from '../events/events.module';
import { ArticlesApiController } from './articles-api.controller';
import { ArticlesResolver } from './articles.resolver';

@Module({
  imports: [EventsModule],
  controllers: [ArticlesController, ArticlesApiController],
  providers: [ArticlesService, PrismaService, ArticlesResolver],
  exports: [ArticlesService],
})
export class ArticlesModule {}
