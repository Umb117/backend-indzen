import { Field, ID, ObjectType } from '@nestjs/graphql';
import { User } from '../../users/models/user.model';
import { Article } from '../../articles/models/article.model';

@ObjectType()
export class Comment {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field()
  createdAt: Date;

  @Field()
  authorId: string;

  @Field()
  articleId: string;

  @Field(() => User)
  author: User;

  @Field(() => Article)
  article: Article;
}
