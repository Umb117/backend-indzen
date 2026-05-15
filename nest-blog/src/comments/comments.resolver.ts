import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { CommentsService } from './comments.service';
import { Comment } from './models/comment.model';
import { AddCommentInput } from './dto/add-comment.input';
import { PrismaService } from '../prisma.service';

@Resolver(() => Comment)
export class CommentsResolver {
  constructor(
    private readonly commentsService: CommentsService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [Comment], { 
    name: 'comments',
    complexity: (options) => options.args.take * options.childComplexity 
  })
  async getCommentsByArticle(
    @Args('articleId') articleId: string,
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.prisma.comment.findMany({
      where: { articleId },
      skip,
      take,
      orderBy: { createdAt: 'desc' }
    });
  }

  @Query(() => Comment, { name: 'comment' })
  async findOne(@Args('id', { type: () => ID }) id: string) {
    return this.commentsService.findOne(id);
  }

  @Mutation(() => Comment)
  async publishComment(@Args('input') input: AddCommentInput) {
    return this.commentsService.create(input);
  }

  @Mutation(() => ID)
  async removeComment(@Args('id', { type: () => ID }) id: string) {
    const comment = await this.commentsService.remove(id);
    return comment.id;
  }

  @ResolveField(() => String)
  async author(@Parent() comment: Comment) {
    return this.prisma.user.findUnique({ where: { id: comment.authorId } });
  }

  @ResolveField(() => String)
  async article(@Parent() comment: Comment) {
    return this.prisma.article.findUnique({ where: { id: comment.articleId } });
  }
}
