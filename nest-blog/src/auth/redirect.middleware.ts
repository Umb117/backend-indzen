import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import Session from 'supertokens-node/recipe/session';

@Injectable()
export class RedirectIfUnauthenticatedMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const session = await Session.getSession(req, res, { sessionRequired: false });
      
      if (session === undefined) {
        return res.redirect('/auth/login');
      }
      
      next();
    } catch (err) {
      res.redirect('/auth/login');
    }
  }
}
