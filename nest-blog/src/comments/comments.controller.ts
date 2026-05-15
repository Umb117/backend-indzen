import { Controller, Post, Body, Delete, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  async create(@Body() createCommentDto: CreateCommentDto, @Res() res: Response) {
    const comment = await this.commentsService.create(createCommentDto);
    return res.redirect(`/articles/${comment.articleId}`);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    const comment = await this.commentsService.remove(id);
    return res.redirect(`/articles/${comment.articleId}`);
  }
}
