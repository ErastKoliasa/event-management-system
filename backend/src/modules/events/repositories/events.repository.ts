import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueryEventsDto } from '../dto/query-events.dto';
import { EventEntity } from '../entities/event.entity';

export interface EventsPageResult {
  items: EventEntity[];
  total: number;
}

@Injectable()
export class EventsRepository {
  constructor(
    @InjectRepository(EventEntity)
    private readonly repo: Repository<EventEntity>,
  ) {}

  private createListQueryBuilder(query: QueryEventsDto) {
    const qb = this.repo
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.category', 'category');

    if (query.categoryId) {
      qb.andWhere('event.categoryId = :categoryId', {
        categoryId: query.categoryId,
      });
    }

    const search = query.search?.trim();
    if (search) {
      qb.andWhere(
        `(LOWER(event.title) LIKE :search
          OR LOWER(event.description) LIKE :search
          OR LOWER(event.location) LIKE :search
          OR LOWER(event.city) LIKE :search
          OR LOWER(event.country) LIKE :search)`,
        { search: `%${search.toLowerCase()}%` },
      );
    }

    const sortBy = query.sortBy ?? 'date';
    const order = (query.order ?? 'asc').toUpperCase() as 'ASC' | 'DESC';

    if (sortBy === 'category') {
      qb.orderBy('category.name', order);
    } else {
      qb.orderBy(`event.${sortBy}`, order);
    }

    return qb;
  }

  findAll(query: QueryEventsDto): Promise<EventsPageResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 9;
    const skip = (page - 1) * limit;

    const qb = this.createListQueryBuilder(query);

    return qb.skip(skip).take(limit).getManyAndCount().then(([items, total]) => ({
      items,
      total,
    }));
  }

  findById(id: string): Promise<EventEntity | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['category'],
    });
  }

  findRecommendationCandidates(
    target: EventEntity,
    excludeId: string,
    dateWindowMs: number,
  ): Promise<EventEntity[]> {
    const targetDate = new Date(target.date);
    const dateFrom = new Date(targetDate.getTime() - dateWindowMs);
    const dateTo = new Date(targetDate.getTime() + dateWindowMs);

    return this.repo
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.category', 'category')
      .where('event.id != :excludeId', { excludeId })
      .andWhere(
        `(event.categoryId = :categoryId
          OR (LOWER(event.city) = LOWER(:city) AND LOWER(event.country) = LOWER(:country))
          OR event.date BETWEEN :dateFrom AND :dateTo)`,
        {
          categoryId: target.categoryId,
          city: target.city,
          country: target.country,
          dateFrom,
          dateTo,
        },
      )
      .getMany();
  }

  create(data: Partial<EventEntity>): Promise<EventEntity> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async update(
    id: string,
    data: Partial<EventEntity>,
  ): Promise<EventEntity | null> {
    const event = await this.repo.preload({ id, ...data });
    if (!event) {
      return null;
    }
    return this.repo.save(event);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
