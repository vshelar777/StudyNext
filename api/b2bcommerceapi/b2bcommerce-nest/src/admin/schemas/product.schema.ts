import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

class Variant {
  @Prop()
  size!: string;

  @Prop()
  color!: string;

  @Prop()
  price!: number;

  @Prop()
  stock!: number;

  @Prop()
  sku!: string;
}

@Schema({ timestamps: true })
export class Product extends Document {

  @Prop()
  name!: string;

  @Prop()
  description!: string;

  @Prop()
  category!: string;

  @Prop([String])
  images!: string[];

  @Prop({ type: [Object] })
  variants!: Variant[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);