import { Controller, Post, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post('create-intent')
  async create(@Body() body: { amount: number }) {
    const paymentIntent =
      await this.paymentService.createPaymentIntent(body.amount);

    return { clientSecret: paymentIntent.client_secret };
  }
}
