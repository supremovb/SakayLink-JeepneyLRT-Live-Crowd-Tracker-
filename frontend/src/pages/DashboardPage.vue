<template>
  <div class="page-container pb-24 md:pb-8">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="section-title">Dashboard</h1>
        <p class="text-sm text-slate-400 mt-1">Real-time analytics and crowd insights</p>
      </div>
      <button @click="refreshData" class="btn-ghost flex items-center gap-1.5 text-sm">
        <svg class="w-4 h-4" :class="{ 'animate-spin': refreshing }" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
        </svg>
        Refresh
      </button>
    </div>

    <!-- Summary Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500 uppercase tracking-wider">Total Routes</span>
          <AppIcon name="route" class="w-5 h-5 text-blue-400" />
        </div>
        <p class="text-3xl font-black text-white mt-1">{{ dashboard?.totalRoutes || 0 }}</p>
        <p class="text-xs text-green-400 mt-1">All monitored</p>
      </div>
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500 uppercase tracking-wider">Stations</span>
          <AppIcon name="pin" class="w-5 h-5 text-green-400" />
        </div>
        <p class="text-3xl font-black text-white mt-1">{{ dashboard?.totalStations || 0 }}</p>
        <p class="text-xs text-blue-400 mt-1">With live data</p>
      </div>
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500 uppercase tracking-wider">Avg Crowd</span>
          <AppIcon name="users" class="w-5 h-5 text-yellow-400" />
        </div>
        <p class="text-3xl font-black" :class="avgCrowdColor">{{ avgCrowd }}%</p>
        <p class="text-xs text-slate-400 mt-1">Across all routes</p>
      </div>
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-500 uppercase tracking-wider">Peak Route</span>
          <AppIcon name="flame" class="w-5 h-5 text-red-400" />
        </div>
        <p class="text-sm font-bold text-red-400 mt-1 truncate">{{ peakRoute?.routeName || 'N/A' }}</p>
        <p class="text-xs text-slate-400 mt-1">{{ peakRoute?.avgCrowdPercentage || 0 }}% avg crowd</p>
      </div>
    </div>

    <!-- Route Crowd Bars -->
    <div class="glass-card p-6 mb-8">
      <h2 class="font-bold text-white mb-6 flex items-center gap-2">
        <svg class="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
        </svg>
        Route Crowd Levels
      </h2>

      <div class="space-y-4">
        <div
          v-for="stat in sortedRouteStats"
          :key="stat.routeId"
          class="group cursor-pointer"
          @click="$router.push(`/routes/${stat.routeId}`)"
        >
          <div class="flex items-center justify-between mb-1.5">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-3 h-3 rounded-full flex-shrink-0" :style="{ backgroundColor: stat.color }"></div>
              <span class="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">{{ stat.routeName }}</span>
              <span class="badge text-[9px] bg-slate-800 text-slate-500 flex-shrink-0">{{ stat.routeType.toUpperCase() }}</span>
            </div>
            <span class="text-sm font-bold ml-3" :class="crowdPercentColor(stat.avgCrowdPercentage)">{{ stat.avgCrowdPercentage }}%</span>
          </div>
          <div class="relative h-3 bg-slate-800 rounded-full overflow-hidden">
            <div
              class="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
              :class="crowdBarGradient(stat.avgCrowdPercentage)"
              :style="{ width: `${stat.avgCrowdPercentage}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Crowd Heatmap Grid -->
    <div class="glass-card p-6 mb-8">
      <h2 class="font-bold text-white mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
        </svg>
        Time-of-Day Crowd Pattern
      </h2>
      <p class="text-xs text-slate-500 mb-4">Typical crowd levels throughout the day (simulated)</p>

      <div class="overflow-x-auto">
        <div class="min-w-[600px]">
          <!-- Time labels -->
          <div class="flex gap-1 mb-2 pl-24">
            <div v-for="hour in hours" :key="hour" class="flex-1 text-center text-[10px] text-slate-500">
              {{ hour }}
            </div>
          </div>
          <!-- Route heatmap rows -->
          <div v-for="stat in dashboard?.routeStats?.slice(0, 5)" :key="stat.routeId" class="flex items-center gap-1 mb-1">
            <span class="text-xs text-slate-400 w-24 truncate flex-shrink-0">{{ stat.routeName.split('(')[0].trim() }}</span>
            <div class="flex gap-1 flex-1">
              <div
                v-for="(level, i) in getHourlyPattern(stat.routeId)"
                :key="i"
                class="flex-1 h-8 rounded-md transition-all duration-300 hover:scale-y-110 cursor-pointer"
                :class="heatmapColor(level)"
                :title="`${hours[i]}: ${level}% crowded`"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Hotspots -->
    <div>
      <h2 class="font-bold text-white mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
        </svg>
        Current Hotspots
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StationCrowdCard
          v-for="report in hotspots"
          :key="`${report.routeId}-${report.stationId}`"
          :report="report"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'
import StationCrowdCard from '@/components/StationCrowdCard.vue'
import AppIcon from '@/components/AppIcon.vue'
import { generateMockCrowdReport } from '@/data/mock'
import type { CrowdReport } from '@/types'

const store = useAppStore()
const dashboard = computed(() => store.dashboardStats)
const refreshing = ref(false)
const hotspots = ref<CrowdReport[]>([])

const hours = ['5AM', '6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM', '9PM']

onMounted(async () => {
  await store.fetchDashboard()
  generateHotspots()
})

function generateHotspots() {
  const reports: CrowdReport[] = []
  for (const route of store.routes) {
    const stations = store.stations.filter((s) => s.routeIds.includes(route.id))
    for (const station of stations.slice(0, 2)) {
      reports.push(generateMockCrowdReport(route.id, station.id))
    }
  }
  hotspots.value = reports.sort((a, b) => b.crowdPercentage - a.crowdPercentage).slice(0, 6)
}

async function refreshData() {
  refreshing.value = true
  await store.fetchDashboard()
  generateHotspots()
  refreshing.value = false
}

const avgCrowd = computed(() => {
  const stats = dashboard.value?.routeStats
  if (!stats?.length) return 0
  return Math.round(stats.reduce((sum, s) => sum + s.avgCrowdPercentage, 0) / stats.length)
})

const avgCrowdColor = computed(() => {
  if (avgCrowd.value > 70) return 'text-red-400'
  if (avgCrowd.value > 40) return 'text-yellow-400'
  return 'text-green-400'
})

const peakRoute = computed(() => {
  const stats = dashboard.value?.routeStats
  if (!stats?.length) return null
  return stats.reduce((peak, s) => (s.avgCrowdPercentage > peak.avgCrowdPercentage ? s : peak))
})

const sortedRouteStats = computed(() => {
  const stats = dashboard.value?.routeStats
  if (!stats) return []
  return [...stats].sort((a, b) => b.avgCrowdPercentage - a.avgCrowdPercentage)
})

// Simulated hourly patterns (rush hour peaks)
function getHourlyPattern(routeId: string): number[] {
  const base = Math.random() * 20 + 10
  return hours.map((_, i) => {
    // Morning rush: 7-9AM (index 2-4), Evening rush: 5-7PM (index 12-14)
    let peak = 0
    if (i >= 2 && i <= 4) peak = 40 + Math.random() * 30
    else if (i >= 12 && i <= 14) peak = 35 + Math.random() * 35
    else if (i >= 5 && i <= 11) peak = 10 + Math.random() * 20
    else peak = Math.random() * 15
    return Math.min(100, Math.round(base + peak))
  })
}

function heatmapColor(level: number): string {
  if (level > 85) return 'bg-red-500/80'
  if (level > 70) return 'bg-orange-500/70'
  if (level > 50) return 'bg-yellow-500/60'
  if (level > 30) return 'bg-green-500/40'
  return 'bg-slate-700/40'
}

function crowdPercentColor(pct: number): string {
  if (pct > 70) return 'text-red-400'
  if (pct > 40) return 'text-yellow-400'
  return 'text-green-400'
}

function crowdBarGradient(pct: number): string {
  if (pct > 70) return 'bg-gradient-to-r from-red-600 to-red-500'
  if (pct > 40) return 'bg-gradient-to-r from-yellow-600 to-yellow-500'
  return 'bg-gradient-to-r from-green-600 to-green-500'
}
</script>
