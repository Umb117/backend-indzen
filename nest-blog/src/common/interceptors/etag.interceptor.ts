import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
const etag = require('etag');

@Injectable()
export class EtagInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest();
    const response = httpContext.getResponse();

    return next.handle().pipe(
      map((data) => {
        if (request.method !== 'GET' || response.statusCode !== 200) {
          return data;
        }

        const entityTag = etag(JSON.stringify(data));
        response.setHeader('ETag', entityTag);

        if (request.headers['if-none-match'] === entityTag) {
          response.status(304);
          return null;
        }

        return data;
      }),
    );
  }
}
