import type { TransitRoute, Station, CrowdReport, FeedItem, DashboardStats } from '@/types'

export const MOCK_ROUTES: TransitRoute[] = [
  {
    id: 'jeep-cubao-kalentong',
    name: 'Cubao - Kalentong',
    type: 'jeepney',
    origin: 'Cubao',
    destination: 'Kalentong',
    stops: ['cubao-terminal', 'aurora-blvd', 'p-tuazon', 'j-ruiz', 'v-mapa', 'old-sta-mesa', 'kalentong'],
    color: '#F59E0B',
    estimatedTravelMins: 25,
    fare: 13,
    operatingHours: { start: '05:00', end: '22:00' },
  },
  {
    id: 'jeep-quiapo-sm-north',
    name: 'Quiapo - SM North EDSA',
    type: 'jeepney',
    origin: 'Quiapo',
    destination: 'SM North EDSA',
    stops: ['quiapo-terminal', 'espana', 'welcome-rotonda', 'philcoa', 'up-diliman', 'sm-north'],
    color: '#10B981',
    estimatedTravelMins: 40,
    fare: 15,
    operatingHours: { start: '04:30', end: '22:30' },
  },
  {
    id: 'lrt1',
    name: 'LRT-1 (Baclaran - Roosevelt)',
    type: 'lrt',
    origin: 'Baclaran',
    destination: 'Roosevelt',
    stops: ['baclaran', 'edsa-taft', 'libertad', 'gil-puyat', 'vito-cruz', 'quirino', 'pedro-gil', 'un-avenue', 'central-terminal', 'carriedo', 'doroteo-jose', 'bambang', 'tayuman', 'blumentritt', 'abad-santos', 'r-papa', 'fifth-ave', 'monumento', 'balintawak', 'roosevelt'],
    color: '#22C55E',
    estimatedTravelMins: 50,
    fare: 20,
    operatingHours: { start: '05:00', end: '21:30' },
  },
  {
    id: 'lrt2',
    name: 'LRT-2 (Recto - Antipolo)',
    type: 'lrt',
    origin: 'Recto',
    destination: 'Antipolo',
    stops: ['recto', 'legarda', 'pureza', 'v-mapa-lrt2', 'j-ruiz-lrt2', 'gilmore', 'betty-go-belmonte', 'cubao-lrt2', 'anonas', 'katipunan', 'santolan', 'marikina', 'antipolo'],
    color: '#8B5CF6',
    estimatedTravelMins: 35,
    fare: 20,
    operatingHours: { start: '05:00', end: '21:30' },
  },
  {
    id: 'mrt3',
    name: 'MRT-3 (North Ave - Taft Ave)',
    type: 'mrt',
    origin: 'North Avenue',
    destination: 'Taft Avenue',
    stops: ['north-ave', 'quezon-ave', 'gma-kamuning', 'cubao-mrt', 'santolan-annapolis', 'ortigas', 'shaw-blvd', 'boni', 'guadalupe', 'buendia', 'ayala', 'magallanes', 'taft-ave'],
    color: '#3B82F6',
    estimatedTravelMins: 30,
    fare: 28,
    operatingHours: { start: '05:00', end: '22:00' },
  },
  {
    id: 'jeep-divisoria-monumento',
    name: 'Divisoria - Monumento',
    type: 'jeepney',
    origin: 'Divisoria',
    destination: 'Monumento',
    stops: ['divisoria', 'recto-jeep', 'blumentritt-jeep', 'g-tuazon', 'monumento-jeep'],
    color: '#EF4444',
    estimatedTravelMins: 20,
    fare: 13,
    operatingHours: { start: '05:00', end: '21:00' },
  },
  {
    id: 'bus-edsa-carousel',
    name: 'EDSA Carousel (Monumento - PITX)',
    type: 'bus',
    origin: 'Monumento',
    destination: 'PITX',
    stops: ['monumento-bus', 'balintawak-bus', 'north-ave-bus', 'quezon-ave-bus', 'nepa-q-mart', 'main-ave-bus', 'santolan-bus', 'ortigas-bus', 'shaw-bus', 'crossing-bus', 'guadalupe-bus', 'ayala-bus', 'taft-bus', 'pitx'],
    color: '#06B6D4',
    estimatedTravelMins: 60,
    fare: 18,
    operatingHours: { start: '04:00', end: '23:00' },
  },
  {
    id: 'jeep-fairview-quiapo',
    name: 'Fairview - Quiapo',
    type: 'jeepney',
    origin: 'Fairview',
    destination: 'Quiapo',
    stops: ['fairview-terminal', 'novaliches', 'mindanao-ave', 'commonwealth-ave', 'batasan', 'ever-gotesco', 'philcoa-jeep', 'quezoncity-hall', 'espana-jeep', 'quiapo-jeep'],
    color: '#D946EF',
    estimatedTravelMins: 50,
    fare: 18,
    operatingHours: { start: '04:30', end: '22:00' },
  },
]

export const MOCK_STATIONS: Station[] = [
  { id: 'baclaran', name: 'Baclaran', type: 'lrt', lat: 14.5342, lng: 120.9987, capacity: 500, routeIds: ['lrt1'], amenities: ['restroom', 'loading-area', 'wifi'] },
  { id: 'edsa-taft', name: 'EDSA-Taft', type: 'lrt', lat: 14.5375, lng: 121.0014, capacity: 600, routeIds: ['lrt1'], amenities: ['restroom', 'transfer-point', 'wifi'] },
  { id: 'gil-puyat', name: 'Gil Puyat', type: 'lrt', lat: 14.5543, lng: 120.9968, capacity: 500, routeIds: ['lrt1'], amenities: ['restroom', 'wifi'] },
  { id: 'pedro-gil', name: 'Pedro Gil', type: 'lrt', lat: 14.5764, lng: 120.9882, capacity: 500, routeIds: ['lrt1'], amenities: ['restroom', 'wifi'] },
  { id: 'central-terminal', name: 'Central Terminal', type: 'lrt', lat: 14.5924, lng: 120.9816, capacity: 700, routeIds: ['lrt1'], amenities: ['restroom', 'wifi', 'food-court'] },
  { id: 'doroteo-jose', name: 'Doroteo Jose', type: 'lrt', lat: 14.6053, lng: 120.9821, capacity: 600, routeIds: ['lrt1', 'lrt2'], amenities: ['restroom', 'transfer-point', 'wifi'] },
  { id: 'blumentritt', name: 'Blumentritt', type: 'lrt', lat: 14.6226, lng: 120.9828, capacity: 500, routeIds: ['lrt1'], amenities: ['restroom', 'wifi'] },
  { id: 'monumento', name: 'Monumento', type: 'lrt', lat: 14.6544, lng: 120.9839, capacity: 700, routeIds: ['lrt1'], amenities: ['restroom', 'wifi', 'transfer-point'] },
  { id: 'roosevelt', name: 'Roosevelt', type: 'lrt', lat: 14.6601, lng: 121.0122, capacity: 600, routeIds: ['lrt1'], amenities: ['restroom', 'parking', 'wifi'] },
  { id: 'recto', name: 'Recto', type: 'lrt', lat: 14.6035, lng: 120.9833, capacity: 500, routeIds: ['lrt2'], amenities: ['restroom', 'wifi'] },
  { id: 'pureza', name: 'Pureza', type: 'lrt', lat: 14.6018, lng: 121.0025, capacity: 400, routeIds: ['lrt2'], amenities: ['restroom'] },
  { id: 'gilmore', name: 'Gilmore', type: 'lrt', lat: 14.6137, lng: 121.0337, capacity: 450, routeIds: ['lrt2'], amenities: ['restroom', 'wifi'] },
  { id: 'cubao-lrt2', name: 'Araneta Center-Cubao', type: 'lrt', lat: 14.6227, lng: 121.0525, capacity: 700, routeIds: ['lrt2', 'mrt3'], amenities: ['restroom', 'transfer-point', 'wifi', 'food-court'] },
  { id: 'katipunan', name: 'Katipunan', type: 'lrt', lat: 14.6312, lng: 121.0726, capacity: 500, routeIds: ['lrt2'], amenities: ['restroom', 'wifi'] },
  { id: 'antipolo', name: 'Antipolo', type: 'lrt', lat: 14.6250, lng: 121.1211, capacity: 600, routeIds: ['lrt2'], amenities: ['restroom', 'parking', 'wifi'] },
  { id: 'north-ave', name: 'North Avenue', type: 'mrt', lat: 14.6521, lng: 121.0332, capacity: 800, routeIds: ['mrt3'], amenities: ['restroom', 'wifi', 'parking'] },
  { id: 'quezon-ave', name: 'Quezon Avenue', type: 'mrt', lat: 14.6431, lng: 121.0385, capacity: 600, routeIds: ['mrt3'], amenities: ['restroom', 'wifi'] },
  { id: 'cubao-mrt', name: 'Araneta Center-Cubao MRT', type: 'mrt', lat: 14.6194, lng: 121.0530, capacity: 800, routeIds: ['mrt3', 'lrt2'], amenities: ['restroom', 'transfer-point', 'wifi', 'food-court'] },
  { id: 'ortigas', name: 'Ortigas', type: 'mrt', lat: 14.5878, lng: 121.0567, capacity: 700, routeIds: ['mrt3'], amenities: ['restroom', 'wifi'] },
  { id: 'shaw-blvd', name: 'Shaw Boulevard', type: 'mrt', lat: 14.5815, lng: 121.0538, capacity: 600, routeIds: ['mrt3'], amenities: ['restroom', 'wifi'] },
  { id: 'guadalupe', name: 'Guadalupe', type: 'mrt', lat: 14.5670, lng: 121.0453, capacity: 550, routeIds: ['mrt3'], amenities: ['restroom'] },
  { id: 'ayala', name: 'Ayala', type: 'mrt', lat: 14.5492, lng: 121.0279, capacity: 800, routeIds: ['mrt3'], amenities: ['restroom', 'wifi', 'food-court'] },
  { id: 'taft-ave', name: 'Taft Avenue', type: 'mrt', lat: 14.5376, lng: 121.0016, capacity: 700, routeIds: ['mrt3'], amenities: ['restroom', 'transfer-point', 'wifi'] },
  { id: 'cubao-terminal', name: 'Cubao Terminal', type: 'jeepney_stop', lat: 14.6193, lng: 121.0530, capacity: 100, routeIds: ['jeep-cubao-kalentong'], amenities: ['waiting-shed'] },
  { id: 'kalentong', name: 'Kalentong', type: 'jeepney_stop', lat: 14.5842, lng: 121.0035, capacity: 80, routeIds: ['jeep-cubao-kalentong'], amenities: ['waiting-shed'] },
  { id: 'quiapo-terminal', name: 'Quiapo Terminal', type: 'jeepney_stop', lat: 14.5986, lng: 120.9838, capacity: 120, routeIds: ['jeep-quiapo-sm-north', 'jeep-fairview-quiapo'], amenities: ['waiting-shed', 'loading-area'] },
  { id: 'sm-north', name: 'SM North EDSA', type: 'jeepney_stop', lat: 14.6569, lng: 121.0282, capacity: 150, routeIds: ['jeep-quiapo-sm-north'], amenities: ['waiting-shed', 'mall-access'] },
  { id: 'divisoria', name: 'Divisoria', type: 'jeepney_stop', lat: 14.6002, lng: 120.9720, capacity: 100, routeIds: ['jeep-divisoria-monumento'], amenities: ['waiting-shed'] },
  { id: 'fairview-terminal', name: 'Fairview Terminal', type: 'jeepney_stop', lat: 14.7186, lng: 121.0808, capacity: 150, routeIds: ['jeep-fairview-quiapo'], amenities: ['waiting-shed', 'loading-area', 'parking'] },
  { id: 'monumento-bus', name: 'Monumento Bus Stop', type: 'bus_stop', lat: 14.6544, lng: 120.9840, capacity: 200, routeIds: ['bus-edsa-carousel'], amenities: ['waiting-shed', 'loading-area'] },
  { id: 'pitx', name: 'PITX', type: 'bus_stop', lat: 14.5100, lng: 120.9877, capacity: 500, routeIds: ['bus-edsa-carousel'], amenities: ['restroom', 'wifi', 'food-court', 'parking'] },
]

const STATION_NAMES: Record<string, string> = {}
MOCK_STATIONS.forEach((s) => { STATION_NAMES[s.id] = s.name })

const ROUTE_NAMES: Record<string, string> = {}
MOCK_ROUTES.forEach((r) => { ROUTE_NAMES[r.id] = r.name })

const STATUSES: CrowdReport['status'][] = ['empty', 'light', 'moderate', 'crowded', 'packed']
const TRENDS: CrowdReport['trend'][] = ['increasing', 'decreasing', 'stable']

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateMockCrowdReport(routeId: string, stationId: string): CrowdReport {
  const crowdPercentage = randomBetween(5, 95)
  let status: CrowdReport['status'] = 'empty'
  if (crowdPercentage > 90) status = 'packed'
  else if (crowdPercentage > 70) status = 'crowded'
  else if (crowdPercentage > 40) status = 'moderate'
  else if (crowdPercentage > 10) status = 'light'

  return {
    stationId,
    stationName: STATION_NAMES[stationId] || stationId,
    routeId,
    routeName: ROUTE_NAMES[routeId] || routeId,
    crowdPercentage,
    status,
    activeCheckins: randomBetween(0, 30),
    avgWaitTime: randomBetween(2, 25),
    recentSightings: [],
    trend: TRENDS[randomBetween(0, 2)],
    updatedAt: new Date().toISOString(),
  }
}

export function generateMockFeed(): FeedItem[] {
  const items: FeedItem[] = []
  const now = Date.now()

  for (let i = 0; i < 25; i++) {
    const route = MOCK_ROUTES[randomBetween(0, MOCK_ROUTES.length - 1)]
    const stationsOnRoute = MOCK_STATIONS.filter((s) => s.routeIds.includes(route.id))
    if (stationsOnRoute.length === 0) continue
    const station = stationsOnRoute[randomBetween(0, stationsOnRoute.length - 1)]

    if (Math.random() > 0.3) {
      items.push({
        type: 'checkin',
        routeId: route.id,
        stationId: station.id,
        crowdLevel: randomBetween(1, 5) as any,
        timestamp: now - i * 60000 * randomBetween(1, 5),
        comment: Math.random() > 0.5
          ? ['Super crowded today!', 'Not too bad', 'Train just left', 'Long queue at the gate', 'Jeepney almost full', 'Empty platform, good time to go!'][randomBetween(0, 5)]
          : undefined,
      })
    } else {
      items.push({
        type: 'sighting',
        routeId: route.id,
        stationId: station.id,
        estimatedArrivalMins: randomBetween(1, 15),
        direction: Math.random() > 0.5 ? 'inbound' : 'outbound',
        timestamp: now - i * 60000 * randomBetween(1, 5),
      })
    }
  }

  return items.sort((a, b) => b.timestamp - a.timestamp)
}

export function generateMockDashboard(): DashboardStats {
  return {
    totalRoutes: MOCK_ROUTES.length,
    totalStations: MOCK_STATIONS.length,
    routeStats: MOCK_ROUTES.map((r) => ({
      routeId: r.id,
      routeName: r.name,
      routeType: r.type,
      color: r.color,
      avgCrowdPercentage: randomBetween(15, 85),
      stationCount: MOCK_STATIONS.filter((s) => s.routeIds.includes(r.id)).length,
    })),
    generatedAt: new Date().toISOString(),
  }
}
