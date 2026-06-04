import { Controller, Get, Param, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ApiKeyGuard } from '../../common/guards/api-key.guard';
import { RecommendationService } from './recommendation.service';

@ApiTags('recommendations')
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard)
@Controller()
export class RecommendationController {
  constructor(
    private readonly recommendationService: RecommendationService,
  ) {}

  @Get('events/:id/recommendations')
  @ApiOperation({ summary: 'Get similar events for an event' })
  getRecommendations(@Param('id', ParseUUIDPipe) id: string) {
    return this.recommendationService.getRecommendations(id);
  }
}
