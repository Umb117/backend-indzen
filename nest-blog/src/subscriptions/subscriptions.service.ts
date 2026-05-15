import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  async create(createSubscriptionDto: CreateSubscriptionDto) {
    return this.prisma.subscription.create({
      data: {
        subscriberId: createSubscriptionDto.subscriberId,
        channelId: createSubscriptionDto.channelId,
      },
      include: {
        subscriber: true,
        channel: true,
      },
    });
  }

  async subscribe(dto: CreateSubscriptionDto) {
    return this.prisma.subscription.create({
    data: {
        subscriberId: dto.subscriberId,
        channelId: dto.channelId,
      },
    });
  }

  async findAll() {
    return this.prisma.subscription.findMany({
      include: {
        subscriber: true,
        channel: true,
      },
    });
  }

  async findAllByUser(userId: string) {
    return this.prisma.subscription.findMany({
      where: { subscriberId: userId },
      include: { channel: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.subscription.findUnique({
      where: { id },
      include: {
        subscriber: true,
        channel: true,
      },
    });
  }

  async update(id: string, updateSubscriptionDto: UpdateSubscriptionDto) {
    return this.prisma.subscription.update({
      where: { id },
      data: updateSubscriptionDto,
    });
  }

  async remove(id: string) {
    return this.prisma.subscription.delete({
      where: { id },
    });
  }

  async findBySubscriber(subscriberId: string) {
    return this.prisma.subscription.findMany({
      where: { subscriberId: subscriberId },
      include: {
        channel: true,
      },
    });
  }

  async findByChannel(channelId: string) {
    return this.prisma.subscription.findMany({
      where: { channelId: channelId },
      include: {
        subscriber: true,
      },
    });
  }
}
