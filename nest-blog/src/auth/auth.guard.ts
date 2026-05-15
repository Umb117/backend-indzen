import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import Session from "supertokens-node/recipe/session"; 
import { verifySession } from "supertokens-node/recipe/session/framework/express";
import { Error as STError } from 'supertokens-node';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest();
    const res = ctx.getResponse();

    try {
      await new Promise<void>((resolve, reject) => {
        verifySession()(req, res, (err: any) => {
          if (err) return reject(err);
          resolve();
        });
      });
      return true;
    } catch (err) {    
      if (STError.isErrorFromSuperTokens(err) && err.type === Session.Error.UNAUTHORISED) {
          throw new UnauthorizedException('Сессия не найдена или истекла');
      }
          throw new UnauthorizedException(); 
    }
  }
}
