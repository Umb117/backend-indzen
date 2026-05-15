import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class SubscribeInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  subscriberId: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  channelId: string;
}
