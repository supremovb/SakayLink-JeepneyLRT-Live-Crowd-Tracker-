import { Injectable } from '@nestjs/common';
import { STATIONS } from '../data/seed';
import { Station } from '../types';

@Injectable()
export class StationsService {
  getAll(): Station[] {
    return STATIONS;
  }

  getById(id: string): Station | undefined {
    return STATIONS.find((s) => s.id === id);
  }

  getByRoute(routeId: string): Station[] {
    return STATIONS.filter((s) => s.routeIds.includes(routeId));
  }

  getByType(type: string): Station[] {
    return STATIONS.filter((s) => s.type === type);
  }

  search(query: string): Station[] {
    const q = query.toLowerCase();
    return STATIONS.filter((s) => s.name.toLowerCase().includes(q));
  }

  getNearby(lat: number, lng: number, radiusKm: number = 2): Station[] {
    return STATIONS.filter((s) => {
      const dist = this.haversineDistance(lat, lng, s.lat, s.lng);
      return dist <= radiusKm;
    }).sort((a, b) => {
      const distA = this.haversineDistance(lat, lng, a.lat, a.lng);
      const distB = this.haversineDistance(lat, lng, b.lat, b.lng);
      return distA - distB;
    });
  }

  private haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = this.degToRad(lat2 - lat1);
    const dLon = this.degToRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.degToRad(lat1)) *
        Math.cos(this.degToRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private degToRad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}
