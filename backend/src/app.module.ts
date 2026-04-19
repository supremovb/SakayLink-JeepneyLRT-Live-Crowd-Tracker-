import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { RoutesModule } from './routes/routes.module';
import { StationsModule } from './stations/stations.module';
import { CheckinsModule } from './checkins/checkins.module';
import { CrowdModule } from './crowd/crowd.module';
import { RealtimeModule } from './realtime/realtime.module';
import { RedisModule } from './redis/redis.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    RedisModule,
    RoutesModule,
    StationsModule,
    CheckinsModule,
    CrowdModule,
    RealtimeModule,
    ReportsModule,
  ],
})
export class AppModule {}
