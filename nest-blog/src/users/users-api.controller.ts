import { Controller, Get, Patch, Post, Body, Param, Delete, Put, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserEntity } from './entities/user.entity';
import { ApiCookieAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';

@ApiTags('users-api')
@Controller('api/users')
export class UsersApiController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Регистрация нового пользователя' })
  @ApiResponse({ status: HttpStatus.CREATED, type: UserEntity })
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Список всех пользователей' })
  @ApiResponse({ status: 200, type: [UserEntity] })
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Получить данные профиля' })
  @ApiResponse({ status: 200, type: UserEntity })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Обновить данные пользователя' })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Удалить пользователя' })
  @ApiResponse({ status: 204, description: 'Пользователь удален' })
  async remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
