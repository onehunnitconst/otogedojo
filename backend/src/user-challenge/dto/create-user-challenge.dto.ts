import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { GoalType } from '@prisma/client';

export class UserChallengeItemDto {
  @IsUUID()
  chartId: string;

  @IsEnum(GoalType)
  goalType: GoalType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  goalValue: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class CreateUserChallengeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  title: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UserChallengeItemDto)
  items: UserChallengeItemDto[];
}
