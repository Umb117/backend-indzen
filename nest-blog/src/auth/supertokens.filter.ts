import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { Error as STError } from 'supertokens-node';

@Catch(STError)
export class SupertokensExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    if (exception.type === 'UNAUTHORISED') {
      return response.redirect('/auth/login');
    }

    if (exception.type === 'TRY_REFRESH_TOKEN') {
      return response.status(401).send('Try refresh token');
    }

    response.status(500).send('Internal Server Error');
  }
}
