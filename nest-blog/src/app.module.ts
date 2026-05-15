import { AppController } from './app.controller';
import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { ArticlesModule } from './articles/articles.module';
import { ArticlesUploadController } from './articles/articles-upload.controller';
import { ChannelsModule } from './channels/channels.module';
import { UsersModule } from './users/users.module';
import { CommentsModule } from './comments/comments.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { SavedArticlesModule } from './saved-articles/saved-articles.module';
import { EventsModule } from './events/events.module';
import { PrismaService } from './prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { S3Module } from './infra/s3/s3.module';
import { CacheModule } from '@nestjs/cache-manager';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { EtagInterceptor } from './common/interceptors/etag.interceptor';
import { AuthModule } from './auth/auth.module';
import { RedirectIfUnauthenticatedMiddleware } from './auth/redirect.middleware';
import { AdminController } from './admin/admin.controller';

@Module({
  imports: [
    CacheModule.register({
        ttl: 5000,
        max: 100,
        isGlobal: true,
    }),
    S3Module,
    PrismaModule,
    ArticlesModule,
    ChannelsModule,
    UsersModule,
    CommentsModule,
    SubscriptionsModule,
    SavedArticlesModule,
    EventsModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      introspection: true,
      playground: true,
    }),
    AuthModule,
    AuthModule.forRoot({
      connectionURI: process.env.SUPERTOKENS_CONNECTION_URI,
      apiKey: process.env.SUPERTOKENS_API_KEY,
      appName: process.env.SUPERTOKENS_APP_NAME,
    }),
  ],
  controllers: [AppController, ArticlesUploadController, AdminController],
  providers: [
      PrismaService,
      {
          provide: APP_INTERCEPTOR,
          useClass: LoggingInterceptor,
      },
      {
          provide: APP_INTERCEPTOR,
          useClass: EtagInterceptor,
      },
  ],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RedirectIfUnauthenticatedMiddleware)
      .forRoutes(
        { path: 'subscriptions', method: RequestMethod.GET },
        { path: 'saved-articles', method: RequestMethod.GET },
        { path: 'create-article', method: RequestMethod.GET },
        { path: 'profile', method: RequestMethod.GET },
        { path: 'admin/users', method: RequestMethod.GET },
      );
  }
}
