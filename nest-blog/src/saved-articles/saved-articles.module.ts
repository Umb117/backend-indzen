import { Module } from '@nestjs/common';
import { SavedArticlesService } from './saved-articles.service';
import { SavedArticlesController } from './saved-articles.controller';
import { PrismaService } from '../prisma.service';
import { EventsModule } from '../events/events.module';
import { SavedArticlesApiController } from './saved-articles-api.controller';
import { SavedArticlesResolver } from './saved-articles.resolver';

@Module({
  imports: [EventsModule],
  controllers: [SavedArticlesController, SavedArticlesApiController],
  providers: [SavedArticlesService, PrismaService, SavedArticlesResolver],
  exports: [SavedArticlesService],
})
export class SavedArticlesModule {}
