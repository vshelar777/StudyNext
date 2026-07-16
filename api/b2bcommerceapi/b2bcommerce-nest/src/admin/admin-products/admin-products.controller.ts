import { Body, Controller, Post } from '@nestjs/common';
import { AdminProductsService } from './admin-products.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('adminproducts')
export class AdminProductsController {
  constructor(private readonly productService: AdminProductsService) {}

  @Post()
  async create(@Body() dto: CreateProductDto) {
    console.log("test",dto)
    return this.productService.createProduct(dto);
  }
}
