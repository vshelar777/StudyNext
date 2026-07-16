import { IsString, IsArray, isString } from 'class-validator';

export class CategoryDto {

  @IsString()
  name!: string;

  @IsString()
  description!: string;

  @IsArray()
  sizes!: string[];

  @IsString()
  icon!: string;

  @IsString()
  slug !: string
}