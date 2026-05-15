import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent, ID } from '@nestjs/graphql';
import { ChannelsService } from './channels.service';
import { Channel } from './models/channel.model';
import { User } from '../users/models/user.model';
import { Article } from '../articles/models/article.model';
import { CreateChannelInput, UpdateChannelInput } from './dto/channel.input';
import { PrismaService } from '../prisma.service';

@Resolver(() => Channel)
export class ChannelsResolver {
  constructor(
    private readonly channelsService: ChannelsService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [Channel], { name: 'channels' })
  async findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.prisma.channel.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
  }

  @Query(() => Channel, { name: 'channel', nullable: true })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.channelsService.findOne(id);
  }

  @Mutation(() => Channel)
  async createChannel(@Args('input') input: CreateChannelInput) {
    return this.channelsService.create({ ...input });
  }

  @Mutation(() => Channel)
  async updateChannelInfo(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateChannelInput,
  ) {
    return this.channelsService.update(id, { ...input });
  }

  @Mutation(() => ID)
  async removeChannel(@Args('id', { type: () => ID }) id: string) {
    await this.channelsService.remove(id);
    return id;
  }

  @ResolveField(() => User)
  async owner(@Parent() channel: Channel) {
    return this.prisma.user.findUnique({ where: { id: channel.ownerId } });
  }

  @ResolveField(() => [Article])
  async articles(
    @Parent() channel: Channel,
    @Args('limit', { type: () => Int, defaultValue: 5 }) limit: number,
  ) {
    return this.prisma.article.findMany({
      where: { channelId: channel.id },
      take: limit,
      orderBy: { createdAt: 'desc' },
    });
  }
}
