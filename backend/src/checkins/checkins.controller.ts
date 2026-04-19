import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { CheckinsService } from './checkins.service';
import { CreateCheckinDto, ReportSightingDto } from './dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Check-ins')
@Controller('api/checkins')
export class CheckinsController {
  constructor(private readonly checkinsService: CheckinsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new check-in' })
  createCheckin(@Body() dto: CreateCheckinDto) {
    return this.checkinsService.createCheckin(dto);
  }

  @Post('sighting')
  @ApiOperation({ summary: 'Report a vehicle sighting' })
  reportSighting(@Body() dto: ReportSightingDto) {
    return this.checkinsService.reportSighting(dto);
  }

  @Get('feed')
  @ApiOperation({ summary: 'Get global activity feed' })
  getFeed(@Query('limit') limit?: string) {
    return this.checkinsService.getActivityFeed(limit ? parseInt(limit, 10) : 20);
  }

  @Get(':routeId/:stationId')
  @ApiOperation({ summary: 'Get recent check-ins for a station on a route' })
  getRecent(
    @Param('routeId') routeId: string,
    @Param('stationId') stationId: string,
  ) {
    return this.checkinsService.getRecentCheckins(routeId, stationId);
  }

  @Get(':routeId/:stationId/sightings')
  @ApiOperation({ summary: 'Get recent vehicle sightings near a station' })
  getSightings(
    @Param('routeId') routeId: string,
    @Param('stationId') stationId: string,
  ) {
    return this.checkinsService.getRecentSightings(routeId, stationId);
  }
}
