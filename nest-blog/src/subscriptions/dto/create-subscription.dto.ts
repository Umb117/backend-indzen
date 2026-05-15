import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateSubscriptionDto {
  @ApiProperty({ 
    description: 'ID пользователя, который подписывается', 
    example: 'cl_user_id_123' 
  })
  @IsString()
  @IsNotEmpty()
  subscriberId: string;

  @ApiProperty({ 
    description: 'ID канала, на который подписываются', 
    example: 'cl_channel_id_456' 
  })
  @IsString()
  @IsNotEmpty()
  channelId: string;
}
