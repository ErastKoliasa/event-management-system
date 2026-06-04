import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEntity } from '../../events/entities/event.entity';
import { CategoryEntity } from '../entities/category.entity';

@Injectable()
export class CategoriesRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly repo: Repository<CategoryEntity>,
  ) {}

  findAll(): Promise<CategoryEntity[]> {
    return this.repo.find({ order: { name: 'ASC' } });
  }

  findById(id: string): Promise<CategoryEntity | null> {
    return this.repo.findOne({ where: { id } });
  }

  findByName(name: string): Promise<CategoryEntity | null> {
    return this.repo.findOne({ where: { name } });
  }

  create(name: string): Promise<CategoryEntity> {
    return this.repo.save(this.repo.create({ name }));
  }

  async update(id: string, name: string): Promise<CategoryEntity | null> {
    const category = await this.repo.preload({ id, name });
    if (!category) {
      return null;
    }
    return this.repo.save(category);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }

  countEvents(id: string): Promise<number> {
    return this.repo.manager.count(EventEntity, { where: { categoryId: id } });
  }
}
