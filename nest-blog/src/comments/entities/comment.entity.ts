import { ApiProperty } from '@nestjs/swagger';

export class CommentEntity {
  @ApiProperty({ example: 'clp789ghi', description: 'ID комментария' })
  id: string;

  @ApiProperty({ example: 'Очень интересная статья!', description: 'Текст' })
  content: string;

  @ApiProperty({ description: 'Дата создания' })
  createdAt: Date;

  @ApiProperty({ example: 'user-id-123', description: 'ID автора' })
  authorId: string;

  @ApiProperty({ example: 'article-id-456', description: 'ID статьи' })
  articleId: string;
}
