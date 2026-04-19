export interface TransitRoute {
  id: string
  name: string
  type: 'jeepney' | 'lrt' | 'mrt' | 'bus'
  origin: string
  destination: string
  stops: string[]
  color: string
  estimatedTravelMins: number
  fare: number
  operatingHours: { start: string; end: string }
}

export interface Station {
  id: string
  name: string
  type: 'lrt' | 'mrt' | 'bus_stop' | 'jeepney_stop'
  lat: number
  lng: number
  capacity: number
  routeIds: string[]
  amenities: string[]
}

export interface CrowdReport {
  stationId: string
  stationName: string
  routeId: string
  routeName: string
  crowdPercentage: number
  status: 'empty' | 'light' | 'moderate' | 'crowded' | 'packed'
  activeCheckins: number
  avgWaitTime: number
  recentSightings: VehicleSighting[]
  trend: 'increasing' | 'decreasing' | 'stable'
  updatedAt: string
}

export interface VehicleSighting {
  id: string
  routeId: string
  nearStationId: string
  reportedBy: string
  timestamp: number
  estimatedArrivalMins: number
  direction: 'inbound' | 'outbound'
}

export interface FeedItem {
  type: 'checkin' | 'sighting'
  routeId: string
  stationId: string
  crowdLevel?: number
  estimatedArrivalMins?: number
  direction?: string
  comment?: string
  timestamp: number
}

export interface DashboardStats {
  totalRoutes: number
  totalStations: number
  routeStats: RouteStats[]
  generatedAt: string
}

export interface RouteStats {
  routeId: string
  routeName: string
  routeType: string
  color: string
  avgCrowdPercentage: number
  stationCount: number
}
