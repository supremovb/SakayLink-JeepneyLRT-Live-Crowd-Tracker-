import type { TransitRoute, Station, CrowdReport, DashboardStats, FeedItem } from '@/types'

const API_BASE = '/api'

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`)
  if (!res.ok) throw new Error(`API Error: ${res.status}`)
  return res.json()
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`API Error: ${res.status}`)
  return res.json()
}

export const api = {
  // Routes
  getRoutes: (params?: { type?: string; search?: string }) => {
    const query = new URLSearchParams()
    if (params?.type) query.set('type', params.type)
    if (params?.search) query.set('search', params.search)
    const qs = query.toString()
    return fetchJson<TransitRoute[]>(`/routes${qs ? `?${qs}` : ''}`)
  },
  getRoute: (id: string) => fetchJson<TransitRoute>(`/routes/${id}`),

  // Stations
  getStations: (params?: { type?: string; routeId?: string; search?: string }) => {
    const query = new URLSearchParams()
    if (params?.type) query.set('type', params.type)
    if (params?.routeId) query.set('routeId', params.routeId)
    if (params?.search) query.set('search', params.search)
    const qs = query.toString()
    return fetchJson<Station[]>(`/stations${qs ? `?${qs}` : ''}`)
  },
  getStation: (id: string) => fetchJson<Station>(`/stations/${id}`),
  getNearbyStations: (lat: number, lng: number, radius?: number) => {
    const query = new URLSearchParams({ lat: String(lat), lng: String(lng) })
    if (radius) query.set('radius', String(radius))
    return fetchJson<Station[]>(`/stations/nearby?${query}`)
  },

  // Crowd
  getCrowdSummary: () => fetchJson<Record<string, CrowdReport[]>>('/crowd/summary'),
  getRouteCrowd: (routeId: string) => fetchJson<CrowdReport[]>(`/crowd/${routeId}`),
  getStationCrowd: (routeId: string, stationId: string) =>
    fetchJson<CrowdReport>(`/crowd/${routeId}/${stationId}`),

  // Check-ins
  createCheckin: (data: {
    userId: string
    routeId: string
    stationId: string
    crowdLevel: number
    waitTimeMins?: number
    comment?: string
    vehicleSpotted?: boolean
  }) => postJson('/checkins', data),

  reportSighting: (data: {
    routeId: string
    nearStationId: string
    reportedBy: string
    estimatedArrivalMins: number
    direction: 'inbound' | 'outbound'
  }) => postJson('/checkins/sighting', data),

  getFeed: (limit?: number) =>
    fetchJson<FeedItem[]>(`/checkins/feed${limit ? `?limit=${limit}` : ''}`),

  // Reports
  getDashboard: () => fetchJson<DashboardStats>('/reports/dashboard'),
  getHotspots: (limit?: number) =>
    fetchJson<CrowdReport[]>(`/reports/hotspots${limit ? `?limit=${limit}` : ''}`),
}
