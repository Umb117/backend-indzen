import { Controller, Get, Post, Body, Delete, Param, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { SavedArticlesService } from './saved-articles.service';
import { CreateSavedArticleDto } from './dto/create-saved-article.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('saved')
export class SavedArticlesController {
  constructor(private readonly savedArticlesService: SavedArticlesService) {}

  @Get()
  @Render('saved/index')
  async findAll() {
    const savedArticles = await this.savedArticlesService.findAll();
    return { savedArticles, title: 'Сохраненные статьи' };
  }

  @Post()
  async create(@Body() createSavedArticleDto: CreateSavedArticleDto, @Res() res: Response) {
    await this.savedArticlesService.create(createSavedArticleDto);
    return res.redirect(`/articles/${createSavedArticleDto.articleId}`);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    const saved = await this.savedArticlesService.findOne(id);
    await this.savedArticlesService.remove(id);
    return res.redirect(`/articles/${saved.articleId}`);
  }
}
