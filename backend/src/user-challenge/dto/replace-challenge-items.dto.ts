import { IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UserChallengeItemDto } from './create-user-challenge.dto';

export class ReplaceChallengeItemsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UserChallengeItemDto)
  items: UserChallengeItemDto[];
}
