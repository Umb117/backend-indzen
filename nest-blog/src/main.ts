import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as fs from 'fs';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { HttpErrorFilter } from './common/filters/http-exception.filter';
import supertokens from 'supertokens-node';
import { SupertokensExceptionFilter } from './auth/supertokens.filter';
import { middleware } from 'supertokens-node/framework/express';
const hbs = require('hbs');


async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({
    origin: ['http://45.131.41.158:3000', 'http://localhost:3000'], 
    allowedHeaders: ['content-type', ...supertokens.getAllCORSHeaders()],
    credentials: true,
  });

  app.use(middleware());

  app.use(require('express').json());
  app.use(require('express').urlencoded({ extended: true }));

  app.useGlobalFilters(new SupertokensExceptionFilter());
  app.useGlobalFilters(new HttpErrorFilter());
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: '/',
  });
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  app.setViewEngine('hbs');
  app.set('view options', { layout: 'layouts/main' });

  hbs.registerHelper('eq', function(a, b) {
    return a === b;
  });
  hbs.registerHelper('isNotEqual', function(a, b) {
    return a !== b;
  });
  hbs.registerHelper('inc', function(value) {
    return parseInt(value) + 1;
  });
  hbs.registerHelper('formatDate', (date) => date ? new Date(date).toLocaleString('ru-RU') : '');

  hbs.registerHelper('truncate', function(text, length) {
    if (!text) return '';
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  });

  const partialsDir = join(__dirname, '..', 'views', 'partials');
  if (fs.existsSync(partialsDir)) {
    fs.readdirSync(partialsDir).forEach(filename => {
      const matches = /^([^.]+).hbs$/.exec(filename);
      if (!matches) {
        return;
      }
      const name = matches[1];
      const filepath = join(partialsDir, filename);
      const template = fs.readFileSync(filepath, 'utf8');
      hbs.registerPartial(name, template);
      console.log(`Registered partial: ${name}`);
    });
  }

  app.use((req, res, next) => {
    if (req.method === 'POST' && req.body && req.body._method) {
      req.method = req.body._method.toUpperCase();
      delete req.body._method;
    }
    next();
  });

  const config = new DocumentBuilder()
    .setTitle('InDzen API')
    .setDescription('Документация RESTful API для блог-платформы InDzen')
    .setVersion('1.0')
    .addTag('articles-api')
    .addTag('users-api')
    .addCookieAuth('sAccessToken', {
       type: 'apiKey',
       in: 'cookie',
       name: 'sAccessToken',
       description: 'SuperTokens Access Token',
    })
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log(`Application is running on: http://localhost:3000`);
  console.log(`SSE endpoint: http://localhost:3000/events/stream`);
}
bootstrap().then();
