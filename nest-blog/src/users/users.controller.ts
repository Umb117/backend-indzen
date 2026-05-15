import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Render('users/index')
  async findAll() {
    const users = await this.usersService.findAll();
    return { users, title: 'Все пользователи' };
  }

  @Get('add')
  @Render('users/create')
  createForm() {
    return { title: 'Создать пользователя' };
  }

  @Post()
  async create(@Body() createUserDto: CreateUserDto, @Res() res: Response) {
    await this.usersService.create(createUserDto);
    return res.redirect('/users');
  }

  @Get(':id')
  @Render('users/show')
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);
    return { user, title: user.name };
  }

  @Get(':id/edit')
  @Render('users/edit')
  async updateForm(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);
    return { user, title: `Редактировать: ${user.name}` };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Res() res: Response,
  ) {
    await this.usersService.update(id, updateUserDto);
    return res.redirect(`/users/${id}`);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    await this.usersService.remove(id);
    return res.redirect('/users');
  }
}
