import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateChannelDto } from './create-channel.dto';
import { IsString, IsOptional, MinLength } from 'class-validator';

export class UpdateChannelDto extends PartialType(CreateChannelDto) {
  
  @ApiProperty({ 
    example: 'Новое название канала', 
    description: 'Название канала (опционально)',
    required: false 
  })
  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;

  @ApiProperty({ 
    example: 'Обновленное описание контента', 
    description: 'Описание канала (опционально)',
    required: false 
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ 
    example: 'https://example.com/new-avatar.png', 
    required: false 
  })
  @IsOptional()
  @IsString()
  avatar?: string;
}
