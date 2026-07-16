import { IsString, IsArray, IsNumber } from 'class-validator';

export class CreateVariantDto {
  @IsString()
  size!: string;
  @IsString()
  color!: string;
  @IsNumber()
  price!: number;
  @IsNumber()
  stock!: number;
  @IsString()
  sku!: string;
}

export class CreateProductDto {
  @IsString()
  name!: string;
  @IsString()
  description!: string;
  @IsString()
  category!: string;
  @IsArray()
  images!: string[];
  @IsArray()
  variants!: CreateVariantDto[];
}
