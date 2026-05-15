import { Controller, Post, Delete, Get, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SavedArticlesService } from './saved-articles.service';

@ApiTags('Saved Articles API')
@Controller('api/saved-articles')
export class SavedArticlesApiController {
  constructor(private readonly savedService: SavedArticlesService) {}

  @Post()
  @ApiOperation({ summary: 'Сохранить статью в закладки' })
  async save(@Body() data: { userId: string, articleId: string }) {
    return this.savedService.save(data);
  }

  @Get(':userId')
  @ApiOperation({ summary: 'Получить список сохраненных статей пользователя' })
  async getSaved(@Param('userId') userId: string) {
    return this.savedService.findAllByUser(userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить статью из закладок' })
  async remove(@Param('id') id: string) {
    return this.savedService.remove(id);
  }
}
