import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Res, Req, UseInterceptors, Header, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ApiExcludeController } from '@nestjs/swagger';
import { CacheInterceptor, CacheTTL, CacheKey } from '@nestjs/cache-manager';
import { ApiCookieAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { SessionContainer } from "supertokens-node/recipe/session";

@ApiExcludeController()
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @UseInterceptors(CacheInterceptor)
  @CacheTTL(5)
  @CacheKey('all_articles_list')
  @Header('Cache-Control', 'public, max-age=20')
  @Get()
  @Render('index')
  async findAll() {
    const articles = await this.articlesService.findAll();
    return { 
      articles, 
      title: 'Все статьи' 
    };
  }

  @Get('add')
  @Render('articles/create')
  createForm() {
    return { 
      title: 'Создать статью' 
    };
  }

  @Post()
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  async create(
    @Req() req: Request, 
    @Body() createArticleDto: CreateArticleDto, 
    @Res() res: Response
  ) {
    try {
      const session = (req as any).session as SessionContainer;
      
      const userId = session.getUserId();

      await this.articlesService.create(createArticleDto, userId);
      
      return res.redirect('/');
    } catch (error) {
      console.error(error);
      return res.status(500).send("Ошибка при создании статьи: " + error.message);
    }
  }

  @Get(':id')
  @Render('article-user-view')
  async findOne(@Param('id') id: string) {
    const article = await this.articlesService.findOne(id);
    return {
      article,
      title: article.title,
      pageScript: 'comments.js'
    };
  }

  @Get(':id/edit')
  @Render('articles/edit')
  async updateForm(@Param('id') id: string) {
    const article = await this.articlesService.findOne(id);
    return { 
      article, 
      title: `Редактировать: ${article.title}` 
    };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateArticleDto: UpdateArticleDto,
    @Res() res: Response,
  ) {
    await this.articlesService.update(id, updateArticleDto);
    return res.redirect(`/articles/${id}`);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    await this.articlesService.remove(id);
    return res.redirect('/articles');
  }

  @Post(':id/like')
  async like(@Param('id') id: string, @Res() res: Response) {
    await this.articlesService.like(id);
    return res.redirect(`/articles/${id}`);
  }
}
