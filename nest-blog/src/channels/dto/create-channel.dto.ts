import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateChannelDto {
  @ApiProperty({ 
    example: 'Tech Talk Go', 
    description: 'Название вашего канала' 
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    example: 'Канал о бэкенд разработке на Go и микросервисах', 
    required: false 
  })
  @IsString()
  description?: string;

  @ApiProperty({ 
    example: 'https://avatar-url.com/img.png',
    default: '/images/default-channel.png'
  })
  @IsString()
  avatar?: string;

  @ApiProperty({ example: 'cl_user_id_123', description: 'ID владельца канала' })
  @IsString()
  @IsNotEmpty()
  ownerId: string;
}
