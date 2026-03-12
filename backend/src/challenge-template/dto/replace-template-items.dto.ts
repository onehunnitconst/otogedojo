import { IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { TemplateItemDto } from './create-challenge-template.dto';

export class ReplaceTemplateItemsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TemplateItemDto)
  items: TemplateItemDto[];
}
