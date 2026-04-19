import { Controller, Get, Param, Query } from '@nestjs/common';
import { RoutesService } from './routes.service';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Routes')
@Controller('api/routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all transit routes' })
  @ApiQuery({ name: 'type', required: false })
  @ApiQuery({ name: 'search', required: false })
  getAll(@Query('type') type?: string, @Query('search') search?: string) {
    if (search) return this.routesService.search(search);
    if (type) return this.routesService.getByType(type);
    return this.routesService.getAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a route by ID' })
  getById(@Param('id') id: string) {
    return this.routesService.getById(id);
  }
}
