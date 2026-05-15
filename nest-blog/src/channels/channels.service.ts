import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';

@Injectable()
export class ChannelsService {
  constructor(private prisma: PrismaService) {}

  async create(createChannelDto: CreateChannelDto) {
    return this.prisma.channel.create({
      data: {
        name: createChannelDto.name,
        description: createChannelDto.description,
        avatar: createChannelDto.avatar,
        ownerId: createChannelDto.ownerId,
      },
      include: {
        owner: true,
      },
    });
  }

  async findAll(pagination?: { page: number; limit: number }) {
    if (!pagination) {
      return this.prisma.channel.findMany();
    }

    const { page, limit } = pagination;
    return this.prisma.channel.findMany({
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async findOne(id: string) {
    return this.prisma.channel.findUnique({
      where: { id },
      include: {
        owner: true,
        articles: {
          include: {
            author: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 10,
        },
        subscribers: {
          include: {
            subscriber: true,
          },
        },
      },
    });
  }

  async update(id: string, updateChannelDto: UpdateChannelDto) {
    return this.prisma.channel.update({
      where: { id },
      data: updateChannelDto,
    });
  }

  async remove(id: string) {
    return this.prisma.channel.delete({
      where: { id },
    });
  }
}
