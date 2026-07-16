import { Body, Controller, Get, Post, Patch, Param, Delete } from '@nestjs/common';
import { CategoryDto } from './dto/category.dto';
import { CategoriesService } from './categories.service';

@Controller('categories') // base route
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  // CREATE
  @Post() // POST /categories
  async create(@Body() categoryDto: CategoryDto) {
    console.log("categoryDto",categoryDto);
    return this.categoriesService.createCategory(categoryDto);
  }

  // READ ALL
  @Get() // GET /categories
  async findAll() {
    return this.categoriesService.getAllCategories();
  }

  // READ ONE
  @Get(':id') // GET /categories/:id
  async findOne(@Param('id') id: string) {
    return this.categoriesService.getCategoryById(id);
  }

  // UPDATE
  @Patch(':id') // PATCH /categories/:id
  async update(@Param('id') id: string, @Body() categoryDto: CategoryDto) {
    return this.categoriesService.updateCategory(id, categoryDto);
  }

  // DELETE
  @Delete(':id') // DELETE /categories/:id
  async remove(@Param('id') id: string) {
    return this.categoriesService.deleteCategory(id);
  }
}