import { Injectable, Logger } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { CheckIn, VehicleSighting } from '../types';
import { CreateCheckinDto, ReportSightingDto } from './dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CheckinsService {
  private readonly logger = new Logger(CheckinsService.name);
  private readonly CHECKIN_TTL = 1800; // 30 minutes
  private readonly SIGHTING_TTL = 600; // 10 minutes

  constructor(private readonly redis: RedisService) {}

  async createCheckin(dto: CreateCheckinDto): Promise<CheckIn> {
    const checkin: CheckIn = {
      id: uuidv4(),
      userId: dto.userId,
      routeId: dto.routeId,
      stationId: dto.stationId,
      timestamp: Date.now(),
      crowdLevel: dto.crowdLevel,
      waitTimeMins: dto.waitTimeMins,
      comment: dto.comment,
      vehicleSpotted: dto.vehicleSpotted,
    };

    const key = `checkin:${checkin.routeId}:${checkin.stationId}:${checkin.id}`;
    await this.redis.set(key, checkin, this.CHECKIN_TTL);

    // Add to active checkins set for this station+route
    const activeKey = `active:${checkin.routeId}:${checkin.stationId}`;
    await this.redis.sadd(activeKey, checkin.id);
    await this.redis.expire(activeKey, this.CHECKIN_TTL);

    // Track crowd level
    const crowdKey = `crowd:${checkin.routeId}:${checkin.stationId}`;
    await this.redis.lpush(crowdKey, JSON.stringify({
      level: checkin.crowdLevel,
      waitTime: checkin.waitTimeMins || 0,
      timestamp: checkin.timestamp,
    }));
    await this.redis.ltrim(crowdKey, 0, 49); // Keep last 50 reports
    await this.redis.expire(crowdKey, this.CHECKIN_TTL);

    // Global activity feed
    await this.redis.lpush('feed:global', JSON.stringify({
      type: 'checkin',
      routeId: checkin.routeId,
      stationId: checkin.stationId,
      crowdLevel: checkin.crowdLevel,
      comment: checkin.comment,
      timestamp: checkin.timestamp,
    }));
    await this.redis.ltrim('feed:global', 0, 99);

    this.logger.log(`Check-in created: ${checkin.id} at ${checkin.stationId}`);
    return checkin;
  }

  async reportSighting(dto: ReportSightingDto): Promise<VehicleSighting> {
    const sighting: VehicleSighting = {
      id: uuidv4(),
      routeId: dto.routeId,
      nearStationId: dto.nearStationId,
      reportedBy: dto.reportedBy,
      timestamp: Date.now(),
      estimatedArrivalMins: dto.estimatedArrivalMins,
      direction: dto.direction,
    };

    const key = `sighting:${sighting.routeId}:${sighting.nearStationId}:${sighting.id}`;
    await this.redis.set(key, sighting, this.SIGHTING_TTL);

    const sightingsKey = `sightings:${sighting.routeId}:${sighting.nearStationId}`;
    await this.redis.lpush(sightingsKey, JSON.stringify(sighting));
    await this.redis.ltrim(sightingsKey, 0, 9);
    await this.redis.expire(sightingsKey, this.SIGHTING_TTL);

    // Activity feed
    await this.redis.lpush('feed:global', JSON.stringify({
      type: 'sighting',
      routeId: sighting.routeId,
      stationId: sighting.nearStationId,
      estimatedArrivalMins: sighting.estimatedArrivalMins,
      direction: sighting.direction,
      timestamp: sighting.timestamp,
    }));
    await this.redis.ltrim('feed:global', 0, 99);

    this.logger.log(`Sighting reported: ${sighting.id} near ${sighting.nearStationId}`);
    return sighting;
  }

  async getRecentCheckins(routeId: string, stationId: string): Promise<any[]> {
    const crowdKey = `crowd:${routeId}:${stationId}`;
    const raw = await this.redis.lrange(crowdKey, 0, 19);
    return raw.map((r) => {
      try { return JSON.parse(r); } catch { return r; }
    });
  }

  async getRecentSightings(routeId: string, stationId: string): Promise<VehicleSighting[]> {
    const key = `sightings:${routeId}:${stationId}`;
    const raw = await this.redis.lrange(key, 0, 9);
    return raw.map((r) => {
      try { return JSON.parse(r); } catch { return r as unknown as VehicleSighting; }
    });
  }

  async getActivityFeed(limit: number = 20): Promise<any[]> {
    const raw = await this.redis.lrange('feed:global', 0, limit - 1);
    return raw.map((r) => {
      try { return JSON.parse(r); } catch { return r; }
    });
  }

  async getActiveCheckinCount(routeId: string, stationId: string): Promise<number> {
    const activeKey = `active:${routeId}:${stationId}`;
    return this.redis.scard(activeKey);
  }
}
