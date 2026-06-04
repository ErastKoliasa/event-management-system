import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { CategoryEntity } from '../entities/category.entity';
import { CategoriesRepository } from '../repositories/categories.repository';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}

  findAll(): Promise<CategoryEntity[]> {
    return this.categoriesRepository.findAll();
  }

  async findOne(id: string): Promise<CategoryEntity> {
    const category = await this.categoriesRepository.findById(id);
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }

  async create(dto: CreateCategoryDto): Promise<CategoryEntity> {
    const existing = await this.categoriesRepository.findByName(dto.name);
    if (existing) {
      throw new ConflictException(`Category "${dto.name}" already exists`);
    }
    return this.categoriesRepository.create(dto.name);
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<CategoryEntity> {
    await this.findOne(id);

    if (!dto.name) {
      return this.findOne(id);
    }

    const existing = await this.categoriesRepository.findByName(dto.name);
    if (existing && existing.id !== id) {
      throw new ConflictException(`Category "${dto.name}" already exists`);
    }

    const updated = await this.categoriesRepository.update(id, dto.name);
    if (!updated) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    const eventsCount = await this.categoriesRepository.countEvents(id);
    if (eventsCount > 0) {
      throw new ConflictException(
        `Cannot delete category: ${eventsCount} event(s) still use it`,
      );
    }
    const deleted = await this.categoriesRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
  }
}
