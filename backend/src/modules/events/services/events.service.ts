import { Injectable, NotFoundException } from '@nestjs/common';
import { GeocodingService } from '../../../common/services/geocoding.service';
import { CategoriesService } from '../../categories/services/categories.service';
import { CreateEventDto } from '../dto/create-event.dto';
import { QueryEventsDto } from '../dto/query-events.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { EventEntity } from '../entities/event.entity';
import { EventsRepository } from '../repositories/events.repository';

@Injectable()
export class EventsService {
  constructor(
    private readonly eventsRepository: EventsRepository,
    private readonly categoriesService: CategoriesService,
    private readonly geocodingService: GeocodingService,
  ) {}

  async findAll(query: QueryEventsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 9;
    const { items, total } = await this.eventsRepository.findAll(query);

    return {
      items,
      total,
      page,
      limit,
      totalPages: total === 0 ? 0 : Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<EventEntity> {
    const event = await this.eventsRepository.findById(id);
    if (!event) {
      throw new NotFoundException(`Event with id ${id} not found`);
    }
    return event;
  }

  async create(dto: CreateEventDto): Promise<EventEntity> {
    await this.categoriesService.findOne(dto.categoryId);
    const coords = await this.resolveCoordinates(dto.city, dto.country);

    return this.eventsRepository.create({
      title: dto.title,
      description: dto.description,
      categoryId: dto.categoryId,
      city: dto.city,
      country: dto.country,
      location: this.buildLocationLabel(dto.city, dto.country),
      latitude: coords.latitude,
      longitude: coords.longitude,
      date: new Date(dto.date),
    });
  }

  async update(id: string, dto: UpdateEventDto): Promise<EventEntity> {
    const existing = await this.findOne(id);

    if (dto.categoryId) {
      await this.categoriesService.findOne(dto.categoryId);
    }

    const city = dto.city ?? existing.city;
    const country = dto.country ?? existing.country;
    const locationChanged =
      dto.city !== undefined || dto.country !== undefined;

    let latitude = existing.latitude;
    let longitude = existing.longitude;

    if (locationChanged) {
      const coords = await this.resolveCoordinates(city, country);
      latitude = coords.latitude;
      longitude = coords.longitude;
    }

    const updated = await this.eventsRepository.update(id, {
      ...(dto.title !== undefined && { title: dto.title }),
      ...(dto.description !== undefined && { description: dto.description }),
      ...(dto.categoryId !== undefined && { categoryId: dto.categoryId }),
      ...(locationChanged && {
        city,
        country,
        latitude,
        longitude,
        location: this.buildLocationLabel(city, country),
      }),
      ...(dto.date !== undefined && { date: new Date(dto.date) }),
    });

    if (!updated) {
      throw new NotFoundException(`Event with id ${id} not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    const deleted = await this.eventsRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException(`Event with id ${id} not found`);
    }
  }

  findRecommendationCandidates(
    target: EventEntity,
    excludeId: string,
    dateWindowMs: number,
  ): Promise<EventEntity[]> {
    return this.eventsRepository.findRecommendationCandidates(
      target,
      excludeId,
      dateWindowMs,
    );
  }

  private async resolveCoordinates(city: string, country: string) {
    const geocoded = await this.geocodingService.forwardGeocode(city, country);

    return {
      latitude: geocoded.latitude,
      longitude: geocoded.longitude,
    };
  }

  private buildLocationLabel(city: string, country: string): string {
    return [city, country].filter(Boolean).join(', ');
  }
}
