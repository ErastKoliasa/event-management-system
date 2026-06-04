import { Injectable } from '@nestjs/common';
import { EventEntity } from '../events/entities/event.entity';
import { EventsService } from '../events/services/events.service';

export interface ScoredEvent {
  event: EventEntity;
  score: number;
}

const CATEGORY_POINTS = 50;
const DATE_POINTS = 30;
const LOCATION_POINTS = 20;
const DATE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000;

@Injectable()
export class RecommendationService {
  constructor(private readonly eventsService: EventsService) {}

  async getRecommendations(
    eventId: string,
    limit = 5,
  ): Promise<ScoredEvent[]> {
    const target = await this.eventsService.findOne(eventId);
    const candidates = await this.eventsService.findRecommendationCandidates(
      target,
      eventId,
      DATE_THRESHOLD_MS,
    );

    return candidates
      .map((candidate) => ({
        event: candidate,
        score: this.calculateScore(target, candidate),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  calculateScore(target: EventEntity, candidate: EventEntity): number {
    let score = 0;

    if (target.categoryId === candidate.categoryId) {
      score += CATEGORY_POINTS;
    }

    const dateDiff = Math.abs(
      new Date(target.date).getTime() - new Date(candidate.date).getTime(),
    );
    if (dateDiff < DATE_THRESHOLD_MS) {
      score += DATE_POINTS;
    }

    const targetCity = target.city?.toLowerCase() ?? '';
    const targetCountry = target.country?.toLowerCase() ?? '';
    if (
      targetCity &&
      targetCountry &&
      targetCity === candidate.city.toLowerCase() &&
      targetCountry === candidate.country.toLowerCase()
    ) {
      score += LOCATION_POINTS;
    }

    return score;
  }
}
