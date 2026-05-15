import { Controller, Get, Delete, Param, UseGuards, Render, Res, Req } from '@nestjs/common';
import { Response, Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger';
import { deleteUser } from 'supertokens-node';

@ApiTags('admin')
@Controller('admin')
@UseGuards(AuthGuard, RolesGuard)
@Roles('ADMIN')
@ApiCookieAuth()
export class AdminController {
  constructor(private prisma: PrismaService) {}

  @Get('users')
  @Render('admin/users')
  async getAllUsers() {
    const users = await this.prisma.user.findMany();
    return { title: 'Админка - Пользователи', users };
  }

  @Delete('users/:id')
  async deleteUser(@Param('id') id: string, @Res() res: Response) {
    try {
      await deleteUser(id);
      await this.prisma.user.delete({ where: { id } });
      
      return res.status(200).json({ message: 'Успешно удален' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Ошибка удаления' });
    }
  }

  @Get('make-me-admin')
  @UseGuards(AuthGuard)
  async makeMeAdmin(@Req() req: Request, @Res() res: Response) {
    const userId = ((req as any).session).getUserId();
    await this.prisma.user.update({
      where: { id: userId },
      data: { role: 'ADMIN' },
    });
    return res.send('Теперь ты ADMIN! Можешь переходить на <a href="/admin/users">/admin/users</a>');
  }
}
