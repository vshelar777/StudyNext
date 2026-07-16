import { Module } from '@nestjs/common';
import { AdminProductsController } from './admin-products.controller';
import { AdminProductsService } from './admin-products.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from '../schemas/product.schema';

@Module({
  imports: [
      MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
    ],
  controllers: [AdminProductsController],
  providers: [AdminProductsService]
})
export class AdminProductsModule {}
