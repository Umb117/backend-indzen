import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent, ID } from '@nestjs/graphql';
import { SavedArticlesService } from './saved-articles.service';
import { SavedArticle } from './models/saved-article.model';
import { SaveArticleInput } from './dto/save-article.input';
import { Article } from '../articles/models/article.model';
import { PrismaService } from '../prisma.service';
import { User } from '../users/models/user.model';

@Resolver(() => SavedArticle)
export class SavedArticlesResolver {
  constructor(
    private readonly savedArticlesService: SavedArticlesService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [SavedArticle], { 
    name: 'savedArticles',
    complexity: (options) => options.args.take * options.childComplexity 
  })
  async findAll(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.savedArticlesService.findAllPaginated(skip, take);
  }

  @Query(() => Boolean)
  async isArticleBookmarked(
    @Args('userId') userId: string,
    @Args('articleId') articleId: string,
  ) {
    const saved = await this.savedArticlesService.checkSaved(userId, articleId);
    return !!saved;
  }

  @Mutation(() => SavedArticle)
  async bookmarkArticle(@Args('input') input: SaveArticleInput) {
    return this.savedArticlesService.save(input);
  }

  @Mutation(() => ID)
  async unbookmarkArticle(@Args('id', { type: () => ID }) id: string) {
    await this.savedArticlesService.remove(id);
    return id;
  }

  @ResolveField(() => Article)
  async article(@Parent() savedArticle: SavedArticle) {
    return this.prisma.article.findUnique({
      where: { id: savedArticle.articleId },
    });
  }

  @ResolveField(() => User)
  async user(@Parent() savedArticle: SavedArticle) {
    return this.prisma.user.findUnique({
      where: { id: savedArticle.userId },
    });
  }
}
