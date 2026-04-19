import { Injectable } from '@nestjs/common';
import { ROUTES } from '../data/seed';
import { TransitRoute } from '../types';

@Injectable()
export class RoutesService {
  getAll(): TransitRoute[] {
    return ROUTES;
  }

  getById(id: string): TransitRoute | undefined {
    return ROUTES.find((r) => r.id === id);
  }

  getByType(type: string): TransitRoute[] {
    return ROUTES.filter((r) => r.type === type);
  }

  search(query: string): TransitRoute[] {
    const q = query.toLowerCase();
    return ROUTES.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.origin.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q),
    );
  }
}
