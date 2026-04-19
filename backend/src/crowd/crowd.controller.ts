import { Controller, Get, Param } from '@nestjs/common';
import { CrowdService } from './crowd.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Crowd Data')
@Controller('api/crowd')
export class CrowdController {
  constructor(private readonly crowdService: CrowdService) {}

  @Get('summary')
  @ApiOperation({ summary: 'Get crowd summary for all routes' })
  getAllSummary() {
    return this.crowdService.getAllCrowdSummary();
  }

  @Get(':routeId')
  @ApiOperation({ summary: 'Get crowd data for all stations on a route' })
  getRouteSummary(@Param('routeId') routeId: string) {
    return this.crowdService.getRouteCrowdSummary(routeId);
  }

  @Get(':routeId/:stationId')
  @ApiOperation({ summary: 'Get crowd data for a specific station on a route' })
  getCrowdData(
    @Param('routeId') routeId: string,
    @Param('stationId') stationId: string,
  ) {
    return this.crowdService.getCrowdReport(routeId, stationId);
  }
}
