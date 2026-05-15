import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { EventsService } from '../events/events.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ArticleNotFoundException } from '../common/exceptions/business.exception';

@Injectable()
export class ArticlesService {
  constructor(
    private prisma: PrismaService,
    private eventsService: EventsService,
  ) {}

  async create(createArticleDto: CreateArticleDto, authorId: string) {
    const article = await this.prisma.article.create({
      data: {
        ...createArticleDto,
        authorId: authorId,
      },
      include: {
        author: true,
        channel: true,
      },
    });

    this.eventsService.emit({
      type: 'article_created',
      data: article,
      timestamp: new Date(),
    });

    return article;
  }

  async findAll() {
    return this.prisma.article.findMany({
      include: {
        author: true,
        channel: true,
        _count: {
          select: { comments: true },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const article = await this.prisma.article.findUnique({
        where: { id },
        include: {
            author: true,
            comments: {
              include: { author: true },
              orderBy: { createdAt: 'desc' }
            }
       },
    })
    if (!article) {
      throw new ArticleNotFoundException(id);
    }
    return article;
  }

  async update(id: string, updateArticleDto: UpdateArticleDto) {
    const article = await this.prisma.article.update({
      where: { id },
      data: updateArticleDto,
      include: {
        author: true,
        channel: true,
      },
    });
    
    this.eventsService.emit({
      type: 'article_updated',
      data: article,
      timestamp: new Date(),
    });
    
    return article;
  }

  async remove(id: string) {
    const article = await this.prisma.article.delete({
      where: { id },
    });
    
    this.eventsService.emit({
      type: 'article_deleted',
      data: { id },
      timestamp: new Date(),
    });
    
    return article;
  }

  async like(id: string) {
    return this.prisma.article.update({
      where: { id },
      data: {
        likes: {
          increment: 1,
        },
      },
    });
  }

  async findAllPaginated(skip: number, take: number) {
    return this.prisma.article.findMany({
      skip,
      take,
      include: { author: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
