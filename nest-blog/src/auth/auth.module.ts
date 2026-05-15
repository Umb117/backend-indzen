import { DynamicModule, Module, RequestMethod, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthMiddleware } from './auth.middleware';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [AuthController],
    providers: [
      AuthService,
      {
        provide: 'CONFIG_OPTIONS',
        useFactory: () => {
          const connectionURI = process.env.ST_CONNECTION_URI;
          const apiKey = process.env.ST_API_KEY;

          if (!connectionURI || !apiKey) {
            throw new Error('Критическая ошибка: ST_CONNECTION_URI или ST_API_KEY не заданы в .env');
          }

          return {
            connectionURI,
            apiKey,
            appInfo: {
              appName: process.env.ST_APP_NAME || 'InDzen',
              apiDomain: process.env.ST_API_DOMAIN || 'http://45.131.41.158:3000',
              websiteDomain: process.env.ST_WEBSITE_DOMAIN || 'http://45.131.41.158:3000',
              apiBasePath: '/auth',
              websiteBasePath: '/auth',
            },
          };
        },
      },
    ],
    exports: [AuthService, 'CONFIG_OPTIONS'],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(AuthMiddleware)
    .exclude(
      { path: 'auth/(.*)', method: RequestMethod.ALL },
      { path: 'articles', method: RequestMethod.GET },
    )
    .forRoutes('*');    
  }
 
  static forRoot(config: { connectionURI: string; apiKey: string; appName: string }): DynamicModule {
    return {
      module: AuthModule,
      providers: [
        {
          provide: 'CONFIG_OPTIONS',
          useValue: config,
        },
        AuthService,
      ],
      controllers: [AuthController],
      exports: [AuthService],
    };
  }
}
