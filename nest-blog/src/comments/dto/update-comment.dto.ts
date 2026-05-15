import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateCommentDto } from './create-comment.dto';
import { IsString, MinLength } from 'class-validator';

export class UpdateCommentDto extends PartialType(CreateCommentDto) {
  @ApiProperty({ 
    description: 'Новый текст комментария', 
    example: 'Это обновленный текст комментария' 
  })
  @IsString()
  @MinLength(1)
  content: string;
}
