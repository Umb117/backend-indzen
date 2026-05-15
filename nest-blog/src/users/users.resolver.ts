import { Resolver, Query, Mutation, Args, ID, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './models/user.model';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { PrismaService } from '../prisma.service';

@Resolver(() => User)
export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [User], { 
    name: 'users',
    complexity: (options) => options.args.take * options.childComplexity 
  })
  async findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.prisma.user.findMany({ skip, take });
  }

  @Query(() => User, { name: 'user' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.usersService.findOne(id);
  }

  @Mutation(() => User)
  async registerUser(@Args('input') createUserInput: CreateUserInput) {
    return this.usersService.create(createUserInput);
  }

  @Mutation(() => User)
  async updateUserProfile(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateUserInput: UpdateUserInput,
  ) {
    return this.usersService.update(id, updateUserInput);
  }

  @Mutation(() => ID)
  async removeUser(@Args('id', { type: () => ID }) id: string) {
    await this.usersService.remove(id);
    return id;
  }

  @ResolveField()
  async articles(@Parent() user: User) {
    return this.prisma.article.findMany({ where: { authorId: user.id } });
  }

  @ResolveField()
  async ownedChannels(@Parent() user: User) {
    return this.prisma.channel.findMany({ where: { ownerId: user.id } });
  }

  @ResolveField()
  async subscriptions(@Parent() user: User) {
    return this.prisma.subscription.findMany({ where: { subscriberId: user.id } });
  }
}
