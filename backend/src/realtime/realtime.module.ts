import { Module } from '@nestjs/common';
import { RealtimeGateway } from './realtime.gateway';
import { CrowdModule } from '../crowd/crowd.module';
import { CheckinsModule } from '../checkins/checkins.module';

@Module({
  imports: [CrowdModule, CheckinsModule],
  providers: [RealtimeGateway],
})
export class RealtimeModule {}
