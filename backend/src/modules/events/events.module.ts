import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GeocodingModule } from '../../common/geocoding.module';
import { CategoriesModule } from '../categories/categories.module';
import { EventsController } from './controllers/events.controller';
import { EventEntity } from './entities/event.entity';
import { EventsRepository } from './repositories/events.repository';
import { EventsService } from './services/events.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([EventEntity]),
    CategoriesModule,
    GeocodingModule,
  ],
  controllers: [EventsController],
  providers: [EventsService, EventsRepository],
  exports: [EventsService],
})
export class EventsModule {}
