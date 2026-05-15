import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { User } from '../../users/models/user.model';
import { Article } from '../../articles/models/article.model';
import { Subscription } from '../../subscriptions/models/subscription.model';

@ObjectType()
export class Channel {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  avatar?: string;

  @Field(() => Int)
  subscribers_count: number;

  @Field()
  createdAt: Date;

  @Field()
  ownerId: string;

  @Field(() => User)
  owner: User;

  @Field(() => [Article], { nullable: 'items' })
  articles: Article[];

  @Field(() => [Subscription], { nullable: 'items' })
  subscribers: Subscription[];
}
