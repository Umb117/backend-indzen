import { Controller, Get, Post, Req, Body, Param, Delete, Put, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ArticleEntity } from './entities/article.entity';
import { ApiCookieAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { SessionContainer } from "supertokens-node/recipe/session";

@ApiTags('articles-api')
@Controller('api/articles')
export class ArticlesApiController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Создать новую статью' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Статья создана', type: ArticleEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: 'Ошибка валидации' })
  async create(@Req() req: any, @Body() createArticleDto: CreateArticleDto) {
    const session = req.session as SessionContainer;
    const userId = session.getUserId();
  
    return this.articlesService.create(createArticleDto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Получить все статьи' })
  @ApiResponse({ status: 200, type: [ArticleEntity] })
  async findAll() {
    return this.articlesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить статью по ID' })
  @ApiParam({ name: 'id', description: 'Идентификатор статьи' })
  @ApiResponse({ status: 200, type: ArticleEntity })
  @ApiResponse({ status: 404, description: 'Статья не найдена' })
  async findOne(@Param('id') id: string) {
    return this.articlesService.findOne(id);
  }

  @Put(':id')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Обновить статью' })
  async update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.articlesService.update(id, updateArticleDto);
  }

  @Delete(':id')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Удалить статью' })
  @ApiResponse({ status: 204, description: 'Статья успешно удалена' })
  async remove(@Param('id') id: string) {
    return this.articlesService.remove(id);
  }
}
