import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    return this.prisma.user.create({
      data: createUserDto,
    });
  }

  async findAll() {
    return this.prisma.user.findMany({
      include: {
        _count: {
          select: {
            articles: true,
            ownedChannels: true,
            subscriptions: true,
            savedArticles: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        articles: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 10,
        },
        ownedChannels: true,
        subscriptions: {
          include: {
            channel: true,
          },
        },
        savedArticles: {
          include: {
            article: true,
          },
        },
      },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async remove(id: string) {
    return this.prisma.user.delete({
      where: { id },
    });
  }

  async findAllPaginated(skip: number, take: number) {
    return this.prisma.user.findMany({
      skip,
      take,
      include: {
        _count: true
      }
    });
  }
}
