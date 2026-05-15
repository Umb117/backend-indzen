import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';


export class CreateSavedArticleDto { 
  @ApiProperty({ example: 'cl_user_id_123' })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 'cmnk21zj70005pc...' })
  @IsString()
  @IsNotEmpty()
  articleId: string;
}
