import { Injectable } from '@nestjs/common';
import { CrowdService } from '../crowd/crowd.service';
import { RoutesService } from '../routes/routes.service';
import { StationsService } from '../stations/stations.service';

@Injectable()
export class ReportsService {
  constructor(
    private readonly crowdService: CrowdService,
    private readonly routesService: RoutesService,
    private readonly stationsService: StationsService,
  ) {}

  async getDashboardStats() {
    const routes = this.routesService.getAll();
    const stations = this.stationsService.getAll();

    const routeStats = await Promise.all(
      routes.map(async (route) => {
        const stationsOnRoute = this.stationsService.getByRoute(route.id);
        let totalCrowd = 0;
        let stationCount = 0;

        for (const station of stationsOnRoute) {
          try {
            const data = await this.crowdService.getCrowdData(route.id, station.id);
            totalCrowd += data.crowdPercentage;
            stationCount++;
          } catch {
            // Skip stations with no data
          }
        }

        return {
          routeId: route.id,
          routeName: route.name,
          routeType: route.type,
          color: route.color,
          avgCrowdPercentage: stationCount > 0 ? Math.round(totalCrowd / stationCount) : 0,
          stationCount: stationsOnRoute.length,
        };
      }),
    );

    return {
      totalRoutes: routes.length,
      totalStations: stations.length,
      routeStats,
      generatedAt: new Date().toISOString(),
    };
  }

  async getHotspots(limit: number = 10) {
    const routes = this.routesService.getAll();
    const allReports: any[] = [];

    for (const route of routes) {
      const stations = this.stationsService.getByRoute(route.id);
      for (const station of stations) {
        try {
          const report = await this.crowdService.getCrowdReport(route.id, station.id);
          allReports.push(report);
        } catch {
          // Skip
        }
      }
    }

    return allReports
      .sort((a, b) => b.crowdPercentage - a.crowdPercentage)
      .slice(0, limit);
  }
}
