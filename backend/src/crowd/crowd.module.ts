import { Module } from '@nestjs/common';
import { CrowdController } from './crowd.controller';
import { CrowdService } from './crowd.service';
import { CheckinsModule } from '../checkins/checkins.module';
import { RoutesModule } from '../routes/routes.module';
import { StationsModule } from '../stations/stations.module';

@Module({
  imports: [CheckinsModule, RoutesModule, StationsModule],
  controllers: [CrowdController],
  providers: [CrowdService],
  exports: [CrowdService],
})
export class CrowdModule {}
