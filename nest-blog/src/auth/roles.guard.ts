import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SessionContainer } from 'supertokens-node/recipe/session';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector, private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.get<string[]>('roles', context.getHandler());
    if (!requiredRoles) return true;

    const req = context.switchToHttp().getRequest();
    const session = (req as any).session as SessionContainer;
    
    if (!session) throw new ForbiddenException('Нет сессии');

    const userId = session.getUserId();
    const user = await this.prisma.user.findUnique({ where: { id: userId } });

    if (!user || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException('Доступ запрещен. Требуются права администратора.');
    }

    return true;
  }
}
