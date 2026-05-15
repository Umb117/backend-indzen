import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async create(createCommentDto: CreateCommentDto) {
    const comment = await this.prisma.comment.create({
      data: createCommentDto,
      include: {
        author: true,
        article: true,
      },
    });
    return comment;
  }

  async findAll() {
    return this.prisma.comment.findMany({
      include: {
        author: true,
        article: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.comment.findUnique({
      where: { id },
      include: {
        author: true,
        article: true,
      },
    });
  }

  async findByArticle(articleId: string) {
    return this.prisma.comment.findMany({
      where: { articleId },
      include: { author: true }
    });
  }

  async update(id: string, updateCommentDto: UpdateCommentDto) {
    return this.prisma.comment.update({
    where: { id },
    data: {
      content: updateCommentDto.content,
    },
  });
  }

  async remove(id: string) {
    const comment = await this.prisma.comment.delete({
      where: { id },
    });
    return comment;
  }

  async findPaginated(skip: number, take: number, articleId?: string) {
    return this.prisma.comment.findMany({
      where: articleId ? { articleId } : {},
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
}
}
