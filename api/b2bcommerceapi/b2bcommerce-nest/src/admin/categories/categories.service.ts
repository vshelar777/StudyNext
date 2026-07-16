import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Category, CategoryDocument } from '../schemas/category.schema';
import { Model } from 'mongoose';
import { CategoryDto } from './dto/category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {}

  // CREATE
  async createCategory(categoryDto: CategoryDto) {
    try {
      const category = new this.categoryModel(categoryDto);
      await category.save();
      return { message: 'Category created successfully', category };
    } catch (error) {
      console.log('Create category error:', error);
      const e = error as { code?: number };
      if (e.code === 11000) {
        throw new ConflictException('Category Already Exisits');
      }
      throw new InternalServerErrorException('Failed to create category');
    }
  }

  // READ ALL
  async getAllCategories() {
    try {
      return await this.categoryModel.find().exec();
    } catch (error) {
      console.error('Get all categories error:', error);
      throw new InternalServerErrorException('Failed to fetch categories');
    }
  }

  // READ ONE
  async getCategoryById(id: string) {
    try {
      const category = await this.categoryModel.findById(id).exec();
      if (!category) {
        throw new NotFoundException(`Category with id ${id} not found`);
      }
      return category;
    } catch (error) {
      console.error('Get category by id error:', error);
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to fetch category');
    }
  }

  // UPDATE
  async updateCategory(id: string, categoryDto: CategoryDto) {
    try {
      const updatedCategory = await this.categoryModel
        .findByIdAndUpdate(id, categoryDto, { new: true })
        .exec();
      if (!updatedCategory) {
        throw new NotFoundException(`Category with id ${id} not found`);
      }
      return { message: 'Category updated successfully', updatedCategory };
    } catch (error) {
      console.error('Update category error:', error);
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update category');
    }
  }

  // DELETE
  async deleteCategory(id: string) {
    try {
      const deletedCategory = await this.categoryModel
        .findByIdAndDelete(id)
        .exec();
      if (!deletedCategory) {
        throw new NotFoundException(`Category with id ${id} not found`);
      }
      return { message: 'Category deleted successfully', deletedCategory };
    } catch (error) {
      console.error('Delete category error:', error);
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to delete category');
    }
  }
}
