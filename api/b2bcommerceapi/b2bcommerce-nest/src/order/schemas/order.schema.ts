import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {

  @Prop({ required: true, unique: true })
  orderNumber!: string;

  @Prop({ required: true })
  userId!: string;

  @Prop({ type: Array, default: [] })
  items!: {
    productId: string;
    quantity: number;
    price: number;
  }[];

  @Prop({ required: true })
  totalAmount!: number;

  @Prop({ default: "pending" })
  status!: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);