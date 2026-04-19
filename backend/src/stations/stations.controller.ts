import { Controller, Get, Param, Query } from '@nestjs/common';
import { StationsService } from './stations.service';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Stations')
@Controller('api/stations')
export class StationsController {
  constructor(private readonly stationsService: StationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all stations' })
  @ApiQuery({ name: 'type', required: false })
  @ApiQuery({ name: 'routeId', required: false })
  @ApiQuery({ name: 'search', required: false })
  getAll(
    @Query('type') type?: string,
    @Query('routeId') routeId?: string,
    @Query('search') search?: string,
  ) {
    if (search) return this.stationsService.search(search);
    if (routeId) return this.stationsService.getByRoute(routeId);
    if (type) return this.stationsService.getByType(type);
    return this.stationsService.getAll();
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Get nearby stations' })
  @ApiQuery({ name: 'lat', required: true })
  @ApiQuery({ name: 'lng', required: true })
  @ApiQuery({ name: 'radius', required: false })
  getNearby(
    @Query('lat') lat: string,
    @Query('lng') lng: string,
    @Query('radius') radius?: string,
  ) {
    return this.stationsService.getNearby(
      parseFloat(lat),
      parseFloat(lng),
      radius ? parseFloat(radius) : 2,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a station by ID' })
  getById(@Param('id') id: string) {
    return this.stationsService.getById(id);
  }
}
