import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsString, IsEmail, IsOptional, IsUrl } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  
  @ApiProperty({ 
    example: 'Ivan Ivanov', 
    description: 'Имя пользователя', 
    required: false 
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ 
    example: 'user@example.com', 
    description: 'Электронная почта', 
    required: false 
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ 
    example: 'https://avatar.com/img.png', 
    description: 'Ссылка на аватар', 
    required: false 
  })
  @IsOptional()
  @IsUrl()
  avatar?: string;
}
