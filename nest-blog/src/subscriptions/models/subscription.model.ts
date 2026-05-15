import { Field, ID, ObjectType } from '@nestjs/graphql';
import { User } from '../../users/models/user.model';
import { Channel } from '../../channels/models/channel.model';

@ObjectType()
export class Subscription {
  @Field(() => ID)
  id: string;

  @Field()
  subscriberId: string;

  @Field()
  channelId: string;

  @Field(() => User)
  subscriber: User;

  @Field(() => Channel)
  channel: Channel;
}
