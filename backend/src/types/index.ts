export interface TransitRoute {
  id: string;
  name: string;
  type: 'jeepney' | 'lrt' | 'mrt' | 'bus';
  origin: string;
  destination: string;
  stops: string[];
  color: string;
  estimatedTravelMins: number;
  fare: number;
  operatingHours: { start: string; end: string };
}

export interface Station {
  id: string;
  name: string;
  type: 'lrt' | 'mrt' | 'bus_stop' | 'jeepney_stop';
  lat: number;
  lng: number;
  capacity: number;
  routeIds: string[];
  amenities: string[];
}

export interface CheckIn {
  id: string;
  userId: string;
  routeId: string;
  stationId: string;
  timestamp: number;
  crowdLevel: 1 | 2 | 3 | 4 | 5;
  waitTimeMins?: number;
  comment?: string;
  vehicleSpotted?: boolean;
}

export interface CrowdData {
  stationId: string;
  routeId: string;
  crowdPercentage: number;
  activeCheckins: number;
  avgWaitTime: number;
  lastUpdated: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  vehicleEta?: number;
}

export interface VehicleSighting {
  id: string;
  routeId: string;
  nearStationId: string;
  reportedBy: string;
  timestamp: number;
  estimatedArrivalMins: number;
  direction: 'inbound' | 'outbound';
}

export interface CrowdReport {
  stationId: string;
  stationName: string;
  routeId: string;
  routeName: string;
  crowdPercentage: number;
  status: 'empty' | 'light' | 'moderate' | 'crowded' | 'packed';
  activeCheckins: number;
  avgWaitTime: number;
  recentSightings: VehicleSighting[];
  trend: 'increasing' | 'decreasing' | 'stable';
  updatedAt: string;
}
