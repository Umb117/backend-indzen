import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const httpContext = context.switchToHttp();
    const response = httpContext.getResponse<Response>();
    const request = httpContext.getRequest();

    return next.handle().pipe(
      tap((data) => {
        const elapsedTime = Date.now() - now;

        console.log(`${request.method} ${request.url} — ${elapsedTime}ms`);

         if (response && !response.headersSent) {
          if (typeof response.setHeader === 'function') {
            response.setHeader('X-Response-Time', `${elapsedTime}ms`);
          }
        }

        if (data && typeof data === 'object' && !Array.isArray(data)) {
          data.serverTime = elapsedTime;
        }
      }),
    );
  }
}
