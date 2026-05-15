import { Controller, Get, Post, Body, Patch, Param, Delete, Query, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { CommentEntity } from './entities/comment.entity';

@ApiTags('comments-api')
@Controller('api/comments')
export class CommentsApiController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Создать комментарий' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CommentEntity })
  async create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить комментарии к статье' })
  async findAll(@Query('articleId') articleId?: string) {
    if (articleId) {
      return this.commentsService.findByArticle(articleId);
    }
    return this.commentsService.findAll();
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Редактировать комментарий' })
  async update(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto) {
    return this.commentsService.update(id, updateCommentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить комментарий' })
  async remove(@Param('id') id: string) {
    return this.commentsService.remove(id);
  }
}
