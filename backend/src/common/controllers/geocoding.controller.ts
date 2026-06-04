import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ForwardGeocodeQueryDto } from '../dto/forward-geocode-query.dto';
import { ReverseGeocodeQueryDto } from '../dto/reverse-geocode-query.dto';
import { ApiKeyGuard } from '../guards/api-key.guard';
import { GeocodingService } from '../services/geocoding.service';

@ApiTags('geocoding')
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard)
@Controller('geocoding')
export class GeocodingController {
  constructor(private readonly geocodingService: GeocodingService) {}

  @Get('reverse')
  @ApiOperation({ summary: 'Reverse geocode coordinates to city/country' })
  reverse(@Query() query: ReverseGeocodeQueryDto) {
    return this.geocodingService.reverseGeocode(query.lat, query.lng);
  }

  @Get('forward')
  @ApiOperation({ summary: 'Forward geocode city and country to coordinates' })
  forward(@Query() query: ForwardGeocodeQueryDto) {
    return this.geocodingService.forwardGeocode(query.city, query.country);
  }
}
