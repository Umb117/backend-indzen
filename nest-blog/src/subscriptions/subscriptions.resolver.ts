import { Resolver, Query, Mutation, Args, ID, Int, ResolveField, Parent } from '@nestjs/graphql';
import { SubscriptionsService } from './subscriptions.service';
import { Subscription } from './models/subscription.model';
import { SubscribeInput } from './dto/create-subscription.input';
import { PrismaService } from '../prisma.service';
import { Channel } from '../channels/models/channel.model';
import { User } from '../users/models/user.model';
import { ChannelsService } from '../channels/channels.service';
import { UsersService } from '../users/users.service';

@Resolver(() => Subscription)
export class SubscriptionsResolver {
  constructor(
    private readonly subscriptionsService: SubscriptionsService,
    private readonly prisma: PrismaService,
    private readonly channelsService: ChannelsService,
    private readonly usersService: UsersService,
  ) {}

  @Query(() => [Subscription], { 
    name: 'subscriptions',
    complexity: (options) => options.args.take * options.childComplexity 
  })
  async findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.prisma.subscription.findMany({
      skip,
      take,
    });
  }

  @Mutation(() => Subscription)
  async subscribeToChannel(@Args('input') input: SubscribeInput) {
    return this.subscriptionsService.subscribe(input);
  }

  @Mutation(() => Boolean)
  async unsubscribeFromChannel(@Args('id', { type: () => ID }) id: string) {
    await this.subscriptionsService.remove(id);
    return true;
  }

   @ResolveField(() => Channel)
  async channel(@Parent() subscription: Subscription) {
    return this.channelsService.findOne(subscription.channelId);
  }

  @ResolveField(() => User)
  async subscriber(@Parent() subscription: Subscription) {
    return this.usersService.findOne(subscription.subscriberId);
  }
}
