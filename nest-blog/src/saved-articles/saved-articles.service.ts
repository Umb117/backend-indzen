import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateSavedArticleDto } from './dto/create-saved-article.dto';
import { UpdateSavedArticleDto } from './dto/update-saved-article.dto';

@Injectable()
export class SavedArticlesService {
  constructor(private prisma: PrismaService) {}

  async create(createSavedArticleDto: CreateSavedArticleDto) {
     return this.prisma.savedArticle.create({
      data: {
        userId: createSavedArticleDto.userId,
        articleId: createSavedArticleDto.articleId,
      },
      include: {
        user: true,
        article: true,
      },
    });
  }

  async save(data: { userId: string; articleId: string }) {
    return this.prisma.savedArticle.create({
      data: {
        userId: data.userId,
        articleId: data.articleId,
      },
    });
  }

  async findAll() {
    return this.prisma.savedArticle.findMany({
      include: {
        user: true,
        article: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.savedArticle.findUnique({
      where: { id },
      include: {
        user: true,
        article: true,
      },
    });
  }

  async update(id: string, updateSavedArticleDto: UpdateSavedArticleDto) {
    return this.prisma.savedArticle.update({
      where: { id },
      data: updateSavedArticleDto,
    });
  }

  async remove(id: string) {
    return this.prisma.savedArticle.delete({
      where: { id },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.savedArticle.findMany({
      where: { userId },
      include: {
        article: {
          include: {
            author: true,
            channel: true,
          },
        },
      },
    });
  }

  async findAllByUser(userId: string) {
    return this.prisma.savedArticle.findMany({
      where: { userId },
      include: { article: true }
    });
  }

  async findByArticle(articleId: string) {
    return this.prisma.savedArticle.findMany({
      where: { articleId },
      include: {
        user: true,
      },
    });
  }

  async checkSaved(userId: string, articleId: string) {
    return this.prisma.savedArticle.findUnique({
      where: {
        userId_articleId: {
          userId,
          articleId,
        },
      },
    });
  }

  async findAllPaginated(skip: number, take: number) {
    return this.prisma.savedArticle.findMany({
      skip,
      take,
      include: {
        article: true,
        user: true,
      },
    });
  }
}
