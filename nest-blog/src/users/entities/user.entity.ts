import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UserEntity {
  @ApiProperty({ example: 'clp123abc', description: 'ID пользователя' })
  id: string;

  @ApiProperty({ example: 'ivan@example.com', description: 'Email пользователя' })
  email: string;

  @ApiProperty({ example: 'Иван Петров', description: 'Имя пользователя' })
  name: string;

  @ApiPropertyOptional({ 
    example: '/images/user-avatar.png', 
    description: 'Ссылка на аватар' 
  })
  avatar?: string;

  @ApiProperty({ description: 'Дата регистрации' })
  createdAt: Date;
}
