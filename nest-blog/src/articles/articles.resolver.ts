import { Resolver, Query, Mutation, Args, ID, Int, ResolveField, Context, Parent } from '@nestjs/graphql';
import { ArticlesService } from './articles.service';
import { Article } from './models/article.model';
import { User } from '../users/models/user.model';
import { CreateArticleInput } from './dto/create-article.input';
import { PrismaService } from '../prisma.service';
import { UseGuards } from '@nestjs/common';
import { ApiCookieAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { SessionContainer } from "supertokens-node/recipe/session";

@Resolver(() => Article)
export class ArticlesResolver {
  constructor(
    private readonly articlesService: ArticlesService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [Article], { 
    name: 'articles',
    complexity: (options) => options.args.take * options.childComplexity
  })
  async findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.articlesService.findAllPaginated(skip, take);
  }

  @Query(() => Article, { name: 'article' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.articlesService.findOne(id);
  }

  @Mutation(() => Article)
  @UseGuards(AuthGuard)
  async createArticle(
    @Args('input') input: CreateArticleInput, 
    @Context() context: any
  ) {
    const session = context.req.session as SessionContainer;
    const userId = session.getUserId();

    return this.articlesService.create(input, userId);
  }

  @Mutation(() => Article)
  async incrementArticleLikes(@Args('id') id: string) {
    return this.articlesService.like(id);
  }

  @Mutation(() => ID)
  async removeArticle(@Args('id', { type: () => ID }) id: string) {
    await this.articlesService.remove(id);
    return id;
  }

  @ResolveField(() => User)
  async author(@Parent() article: Article) {
    return this.prisma.user.findUnique({ where: { id: article.authorId } });
  }
}
