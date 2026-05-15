import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsUUID, MinLength } from 'class-validator';

export class CreateArticleDto {
  @ApiProperty({ 
    description: 'Заголовок статьи', 
    example: 'Как я изучил NestJS за неделю' 
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  title: string;

  @ApiProperty({ 
    description: 'Полный текст статьи в формате HTML или Markdown', 
    example: '<p>Много интересного текста...</p>' 
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiPropertyOptional({ 
    description: 'Краткое описание для превью в ленте', 
    example: 'История о тернистом пути разработчика...' 
  })
  @IsOptional()
  @IsString()
  preview?: string;

  @ApiProperty({ 
    description: 'Категория статьи', 
    example: 'Программирование' 
  })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiPropertyOptional({ 
    description: 'URL основного изображения статьи', 
    example: '/images/articles/my-post.jpg' 
  })
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty({ 
    description: 'ID автора (User)', 
    example: 'clp123abc...' 
  })
  @IsString()
  @IsOptional()
  authorId?: string;

  @ApiPropertyOptional({ 
    description: 'ID канала, в котором публикуется статья', 
    example: 'clp456def...' 
  })
  @IsOptional()
  @IsString()
  channelId?: string;
}
