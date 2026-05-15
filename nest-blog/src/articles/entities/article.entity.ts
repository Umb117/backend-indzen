import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ArticleEntity {
  @ApiProperty({ example: 'clp123abc', description: 'Уникальный идентификатор статьи' })
  id: string;

  @ApiProperty({ example: 'Заголовок статьи', description: 'Заголовок' })
  title: string;

  @ApiProperty({ example: 'Текст контента...', description: 'Основное содержимое' })
  content: string;

  @ApiPropertyOptional({ example: 'Краткое превью', description: 'Описание для ленты' })
  preview?: string;

  @ApiProperty({ example: 'Программирование', description: 'Категория' })
  category: string;

  @ApiPropertyOptional({ example: '/images/img.jpg', description: 'Путь к изображению' })
  image?: string;

  @ApiProperty({ example: 105, description: 'Количество лайков' })
  likes: number;

  @ApiProperty({ example: '2026-04-03T19:00:00Z', description: 'Дата создания' })
  createdAt: Date;

  @ApiProperty({ example: 'user-id-123', description: 'ID автора' })
  authorId: string;

  @ApiPropertyOptional({ example: 'channel-id-456', description: 'ID канала' })
  channelId?: string;
}
