import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Article } from '../../articles/models/article.model';
import { Comment } from '../../comments/models/comment.model';
import { Channel } from '../../channels/models/channel.model';
import { Subscription } from '../../subscriptions/models/subscription.model';
import { SavedArticle } from '../../saved-articles/models/saved-article.model';

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  avatar?: string;

  @Field(() => [Article], { nullable: 'items' })
  articles: Article[];

  @Field(() => [Comment], { nullable: 'items' })
  comments: Comment[];

  @Field(() => [Channel], { nullable: 'items' })
  ownedChannels: Channel[];

  @Field(() => [Subscription], { nullable: 'items' })
  subscriptions: Subscription[];

  @Field(() => [SavedArticle], { nullable: 'items' })
  savedArticles: SavedArticle[];
}
