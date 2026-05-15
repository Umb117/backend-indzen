import { Field, ID, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Article {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field()
  content: string;

  @Field({ nullable: true })
  preview?: string;

  @Field()
  category: string;

  @Field({ nullable: true })
  image?: string;

  @Field(() => Int)
  likes: number;

  @Field()
  createdAt: Date;

  authorId: string; 
  
  channelId?: string;
}
