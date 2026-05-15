import { Controller, Get, Post, Render, Body, Res, Req, UseGuards } from '@nestjs/common';
import { Response, Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import type { SessionContainer } from "supertokens-node/recipe/session";
import { AuthGuard } from './auth.guard';
import * as Session from "supertokens-node/recipe/session";
import * as EmailPassword from "supertokens-node/recipe/emailpassword";
import { convertToRecipeUserId } from "supertokens-node";
import { ApiCookieAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@Controller()
export class AuthController {
  constructor(private prisma: PrismaService) {}

  @Get('auth/login')
  @Render('auth/login')
  showLoginPage() {
    return { title: 'Вход' };
  }

  @Get('auth/register')
  @Render('auth/register')
  showRegisterPage() {
    return { title: 'Регистрация' };
  }


  @Post('auth/login')
  async handleLogin(@Req() req: Request, @Res() res: Response) {
    const { email, password } = req.body;

    try {  
      const response = await EmailPassword.signIn("public", email, password);

      if (response.status === "WRONG_CREDENTIALS_ERROR") {
        return res.redirect('/auth/login?error=wrong_credentials');
      }

      await Session.createNewSession(
        req, 
        res, 
        "public", 
        convertToRecipeUserId(response.user.id)
      );

      return res.redirect('/profile');
    } catch (err) {
      console.error(err);
      return res.redirect('/auth/login?error=server_error');
    }
  }

  @Post('auth/register')
  async handleRegister(@Body() body, @Res() res: Response) {
    const { email, password, name } = body;

    try {
      const signUpResponse = await EmailPassword.signUp('public', email, password);

      if (signUpResponse.status === 'OK') {
        const userId = signUpResponse.user.id;

        await this.prisma.user.create({
          data: {
            id: userId,
            email: email,
            name: name,
            avatar: "/images/user-avatar.png"
          }
        });

        return res.redirect('/auth/login?success=true');
      } else {
        return res.redirect('/auth/register?error=email_exists');
      }
    } catch (e) {
      console.error("ОШИБКА РЕГИСТРАЦИИ:", e);
      return res.redirect('/auth/register?error=server_error');
    }
  }

  @Get('profile')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @Render('profile')
  async getProfile(@Req() req: Request) {
    const session = (req as any).session as SessionContainer | undefined;

    if (!session) {
      return { title: 'Ошибка', error: 'Нужна авторизация' };
    }

    const userId = session.getUserId();
    const user = await this.prisma.user.findUnique({ where: { id: userId } });

    return {
      title: 'Мой профиль',
      user,
      session: { ...user, isAuthenticated: true }
    };
  }
  
  @Post('logout')
  @UseGuards(AuthGuard)
  @ApiCookieAuth()
  @ApiOperation({ summary: 'Выход из аккаунта' })
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('sAccessToken', {
       path: '/',
       httpOnly: true,
    }); 
    
    return { message: 'Успешный выход из системы' };
  }
}
