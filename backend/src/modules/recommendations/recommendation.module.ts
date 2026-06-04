import { Module } from '@nestjs/common';
import { EventsModule } from '../events/events.module';
import { RecommendationController } from './recommendation.controller';
import { RecommendationService } from './recommendation.service';

@Module({
  imports: [EventsModule],
  controllers: [RecommendationController],
  providers: [RecommendationService],
})
export class RecommendationsModule {}
