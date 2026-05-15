import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Article } from '../../articles/models/article.model';
import { User } from '../../users/models/user.model';

@ObjectType()
export class SavedArticle {
  @Field(() => ID)
  id: string;

  @Field()
  userId: string;

  @Field()
  articleId: string;

  @Field(() => User)
  user: User;

  @Field(() => Article)
  article: Article;
}
