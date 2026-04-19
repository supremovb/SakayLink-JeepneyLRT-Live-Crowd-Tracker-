import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { CrowdModule } from '../crowd/crowd.module';
import { RoutesModule } from '../routes/routes.module';
import { StationsModule } from '../stations/stations.module';

@Module({
  imports: [CrowdModule, RoutesModule, StationsModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
