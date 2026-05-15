import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from '../prisma.service';
import { EventsModule } from '../events/events.module';
import { UsersApiController } from './users-api.controller';
import { UsersResolver } from './users.resolver';

@Module({
  imports: [EventsModule],
  controllers: [UsersController, UsersApiController],
  providers: [UsersService, PrismaService, UsersResolver],
  exports: [UsersService],
})
export class UsersModule {}
