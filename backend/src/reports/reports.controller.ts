import { Controller, Get, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Reports')
@Controller('api/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  getDashboard() {
    return this.reportsService.getDashboardStats();
  }

  @Get('hotspots')
  @ApiOperation({ summary: 'Get crowd hotspots' })
  getHotspots(@Query('limit') limit?: string) {
    return this.reportsService.getHotspots(limit ? parseInt(limit, 10) : 10);
  }
}
