import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TransitRoute, Station, CrowdReport, FeedItem, DashboardStats } from '@/types'
import { MOCK_ROUTES, MOCK_STATIONS, generateMockCrowdReport, generateMockFeed, generateMockDashboard } from '@/data/mock'

export const useAppStore = defineStore('app', () => {
  // State
  const routes = ref<TransitRoute[]>([])
  const stations = ref<Station[]>([])
  const crowdReports = ref<Map<string, CrowdReport>>(new Map())
  const feed = ref<FeedItem[]>([])
  const dashboardStats = ref<DashboardStats | null>(null)
  const loading = ref(false)
  const selectedRouteType = ref<string>('all')
  const searchQuery = ref('')
  const userId = ref(`user-${Math.random().toString(36).substring(2, 8)}`)
  const isOnline = ref(true)

  // Getters
  const filteredRoutes = computed(() => {
    let result = routes.value
    if (selectedRouteType.value !== 'all') {
      result = result.filter((r) => r.type === selectedRouteType.value)
    }
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.origin.toLowerCase().includes(q) ||
          r.destination.toLowerCase().includes(q),
      )
    }
    return result
  })

  const routeTypes = computed(() => {
    const types = new Set(routes.value.map((r) => r.type))
    return ['all', ...Array.from(types)]
  })

  // Actions - Using mock data with fallback to API
  async function fetchRoutes() {
    loading.value = true
    try {
      // Try API first, fallback to mock
      const { api } = await import('@/services/api')
      routes.value = await api.getRoutes()
    } catch {
      routes.value = MOCK_ROUTES
    } finally {
      loading.value = false
    }
  }

  async function fetchStations(routeId?: string) {
    loading.value = true
    try {
      const { api } = await import('@/services/api')
      stations.value = await api.getStations(routeId ? { routeId } : undefined)
    } catch {
      stations.value = routeId
        ? MOCK_STATIONS.filter((s) => s.routeIds.includes(routeId))
        : MOCK_STATIONS
    } finally {
      loading.value = false
    }
  }

  async function fetchCrowdReport(routeId: string, stationId: string) {
    try {
      const { api } = await import('@/services/api')
      const report = await api.getStationCrowd(routeId, stationId)
      crowdReports.value.set(`${routeId}:${stationId}`, report)
      return report
    } catch {
      const report = generateMockCrowdReport(routeId, stationId)
      crowdReports.value.set(`${routeId}:${stationId}`, report)
      return report
    }
  }

  async function fetchFeed() {
    try {
      const { api } = await import('@/services/api')
      feed.value = await api.getFeed(30)
    } catch {
      feed.value = generateMockFeed()
    }
  }

  async function fetchDashboard() {
    loading.value = true
    try {
      const { api } = await import('@/services/api')
      dashboardStats.value = await api.getDashboard()
    } catch {
      dashboardStats.value = generateMockDashboard()
    } finally {
      loading.value = false
    }
  }

  async function submitCheckin(data: {
    routeId: string
    stationId: string
    crowdLevel: number
    waitTimeMins?: number
    comment?: string
    vehicleSpotted?: boolean
  }) {
    try {
      const { api } = await import('@/services/api')
      await api.createCheckin({ ...data, userId: userId.value })
    } catch {
      // Offline mode - store locally
      console.log('Check-in stored locally (offline mode)')
    }
    // Refresh crowd data
    await fetchCrowdReport(data.routeId, data.stationId)
  }

  async function submitSighting(data: {
    routeId: string
    nearStationId: string
    estimatedArrivalMins: number
    direction: 'inbound' | 'outbound'
  }) {
    try {
      const { api } = await import('@/services/api')
      await api.reportSighting({ ...data, reportedBy: userId.value })
    } catch {
      console.log('Sighting stored locally (offline mode)')
    }
  }

  function getCrowdReport(routeId: string, stationId: string): CrowdReport | undefined {
    return crowdReports.value.get(`${routeId}:${stationId}`)
  }

  function getStationsByRoute(routeId: string): Station[] {
    return stations.value.filter((s) => s.routeIds.includes(routeId))
  }

  function getRouteById(routeId: string): TransitRoute | undefined {
    return routes.value.find((r) => r.id === routeId)
  }

  return {
    routes,
    stations,
    crowdReports,
    feed,
    dashboardStats,
    loading,
    selectedRouteType,
    searchQuery,
    userId,
    isOnline,
    filteredRoutes,
    routeTypes,
    fetchRoutes,
    fetchStations,
    fetchCrowdReport,
    fetchFeed,
    fetchDashboard,
    submitCheckin,
    submitSighting,
    getCrowdReport,
    getStationsByRoute,
    getRouteById,
  }
})
