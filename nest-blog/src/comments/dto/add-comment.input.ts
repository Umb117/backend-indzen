import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

@InputType()
export class AddCommentInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  content: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  authorId: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  articleId: string;
}
