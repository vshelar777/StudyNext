import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { Counter, CounterDocument } from './schemas/counter.schema';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {

  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(Counter.name) private counterModel: Model<CounterDocument>,
  ) {}

  async getNextOrderNumber(): Promise<string> {

    const counter = await this.counterModel.findOneAndUpdate(
      { name: "order" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const seq = counter.seq.toString().padStart(6, "0");

    return `ORD-${new Date().getFullYear()}-${seq}`;
  }

  async createOrder(createOrderDto: CreateOrderDto) {

    const orderNumber = await this.getNextOrderNumber();

    let totalAmount = 0;

    createOrderDto.items.forEach(item => {
      totalAmount += item.price * item.quantity;
    });

    const order = await this.orderModel.create({
      orderNumber,
      userId: createOrderDto.userId,
      items: createOrderDto.items,
      totalAmount
    });

    return {
      message: "Order created successfully",
      orderNumber: order.orderNumber
    };
  }
}