import { Injectable } from '@nestjs/common';
import { CheckinsService } from '../checkins/checkins.service';
import { StationsService } from '../stations/stations.service';
import { RoutesService } from '../routes/routes.service';
import { CrowdData, CrowdReport } from '../types';

@Injectable()
export class CrowdService {
  constructor(
    private readonly checkinsService: CheckinsService,
    private readonly stationsService: StationsService,
    private readonly routesService: RoutesService,
  ) {}

  async getCrowdData(routeId: string, stationId: string): Promise<CrowdData> {
    const recentCheckins = await this.checkinsService.getRecentCheckins(routeId, stationId);
    const activeCount = await this.checkinsService.getActiveCheckinCount(routeId, stationId);
    const station = this.stationsService.getById(stationId);
    const sightings = await this.checkinsService.getRecentSightings(routeId, stationId);

    const crowdLevels = recentCheckins.map((c: any) => c.level || 3);
    const avgCrowd = crowdLevels.length > 0
      ? crowdLevels.reduce((a: number, b: number) => a + b, 0) / crowdLevels.length
      : 0;

    const waitTimes = recentCheckins
      .filter((c: any) => c.waitTime > 0)
      .map((c: any) => c.waitTime);
    const avgWaitTime = waitTimes.length > 0
      ? waitTimes.reduce((a: number, b: number) => a + b, 0) / waitTimes.length
      : 0;

    const crowdPercentage = Math.min(100, Math.round((avgCrowd / 5) * 100));

    // Determine trend
    let trend: 'increasing' | 'decreasing' | 'stable' = 'stable';
    if (recentCheckins.length >= 3) {
      const recent = recentCheckins.slice(0, 3).map((c: any) => c.level || 3);
      const older = recentCheckins.slice(-3).map((c: any) => c.level || 3);
      const recentAvg = recent.reduce((a: number, b: number) => a + b, 0) / recent.length;
      const olderAvg = older.reduce((a: number, b: number) => a + b, 0) / older.length;
      if (recentAvg > olderAvg + 0.3) trend = 'increasing';
      else if (recentAvg < olderAvg - 0.3) trend = 'decreasing';
    }

    const latestSighting = sightings[0];
    const vehicleEta = latestSighting
      ? Math.max(0, latestSighting.estimatedArrivalMins - Math.floor((Date.now() - latestSighting.timestamp) / 60000))
      : undefined;

    return {
      stationId,
      routeId,
      crowdPercentage,
      activeCheckins: activeCount,
      avgWaitTime: Math.round(avgWaitTime),
      lastUpdated: Date.now(),
      trend,
      vehicleEta,
    };
  }

  async getCrowdReport(routeId: string, stationId: string): Promise<CrowdReport> {
    const crowdData = await this.getCrowdData(routeId, stationId);
    const station = this.stationsService.getById(stationId);
    const route = this.routesService.getById(routeId);
    const sightings = await this.checkinsService.getRecentSightings(routeId, stationId);

    let status: CrowdReport['status'] = 'empty';
    if (crowdData.crowdPercentage > 90) status = 'packed';
    else if (crowdData.crowdPercentage > 70) status = 'crowded';
    else if (crowdData.crowdPercentage > 40) status = 'moderate';
    else if (crowdData.crowdPercentage > 10) status = 'light';

    return {
      stationId,
      stationName: station?.name || stationId,
      routeId,
      routeName: route?.name || routeId,
      crowdPercentage: crowdData.crowdPercentage,
      status,
      activeCheckins: crowdData.activeCheckins,
      avgWaitTime: crowdData.avgWaitTime,
      recentSightings: sightings,
      trend: crowdData.trend,
      updatedAt: new Date().toISOString(),
    };
  }

  async getRouteCrowdSummary(routeId: string): Promise<CrowdReport[]> {
    const stations = this.stationsService.getByRoute(routeId);
    const reports: CrowdReport[] = [];
    for (const station of stations) {
      const report = await this.getCrowdReport(routeId, station.id);
      reports.push(report);
    }
    return reports;
  }

  async getAllCrowdSummary(): Promise<Record<string, CrowdReport[]>> {
    const routes = this.routesService.getAll();
    const summary: Record<string, CrowdReport[]> = {};
    for (const route of routes) {
      summary[route.id] = await this.getRouteCrowdSummary(route.id);
    }
    return summary;
  }
}
