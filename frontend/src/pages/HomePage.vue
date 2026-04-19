<template>
  <div class="pb-24 md:pb-8">
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-transparent to-transparent"></div>
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl"></div>
      
      <div class="page-container relative pt-8 sm:pt-16 pb-12">
        <div class="max-w-3xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 animate-fade-in">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span class="text-xs font-medium text-blue-300">Real-time tracking active</span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight animate-slide-up">
            Know the crowd
            <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
              before you go
            </span>
          </h1>

          <p class="mt-4 sm:mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed animate-slide-up" style="animation-delay: 0.1s">
            SakayLink helps Manila commuters check real-time crowd levels at LRT, MRT, jeepney, and bus stations. 
            Report conditions, spot vehicles, and skip the packed platforms.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 animate-slide-up" style="animation-delay: 0.2s">
            <router-link to="/checkin" class="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Check In Now
            </router-link>
            <router-link to="/routes" class="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
              </svg>
              Browse Routes
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Stats -->
    <section class="page-container -mt-2">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div v-for="stat in quickStats" :key="stat.label" class="stat-card animate-scale-in" :style="{ animationDelay: stat.delay }">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center" :class="stat.iconBg">
              <AppIcon :name="stat.icon" class="w-4 h-4" :class="stat.color" />
            </div>
            <span class="text-2xl sm:text-3xl font-black" :class="stat.color">{{ stat.value }}</span>
          </div>
          <p class="text-xs text-slate-500 mt-1">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="page-container mt-12">
      <h2 class="section-title mb-6 text-center">How It Works</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div v-for="(step, i) in steps" :key="i" class="glass-card p-6 text-center group hover:border-blue-500/30 transition-all duration-300">
          <div class="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 transition-transform group-hover:scale-110" :class="step.bg">
            <AppIcon :name="step.icon" class="w-7 h-7 text-white" />
          </div>
          <h3 class="font-bold text-white mb-2">{{ step.title }}</h3>
          <p class="text-sm text-slate-400 leading-relaxed">{{ step.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Live Route Overview -->
    <section class="page-container mt-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="section-title">Live Routes</h2>
        <router-link to="/routes" class="btn-ghost text-sm flex items-center gap-1">
          View all
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <RouteCard
          v-for="route in store.routes.slice(0, 6)"
          :key="route.id"
          :route="route"
          :crowd-percentage="getRandomCrowd(route.id)"
          @click="goToRoute(route.id)"
        />
      </div>
    </section>

    <!-- Recent Activity -->
    <section class="page-container mt-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="section-title">Recent Activity</h2>
        <router-link to="/activity" class="btn-ghost text-sm flex items-center gap-1">
          View all
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </router-link>
      </div>

      <div class="glass-card divide-y divide-slate-800/60">
        <div
          v-for="(item, i) in store.feed.slice(0, 8)"
          :key="i"
          class="p-4 flex items-center gap-3 hover:bg-slate-800/30 transition-colors"
        >
          <div
            class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            :class="item.type === 'checkin' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'"
          >
            <svg v-if="item.type === 'checkin'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
            </svg>
            <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-white">
              <span v-if="item.type === 'checkin'">
                Commuter reported <strong :class="crowdLevelColor(item.crowdLevel || 3)">Level {{ item.crowdLevel }}</strong> crowd
              </span>
              <span v-else>
                Vehicle spotted <strong class="text-green-400">~{{ item.estimatedArrivalMins }}min</strong> away
              </span>
            </p>
            <p class="text-xs text-slate-500 truncate">{{ getStationName(item.stationId) }} · {{ getRouteName(item.routeId) }}</p>
          </div>
          <span class="text-[10px] text-slate-600 flex-shrink-0">{{ timeAgo(item.timestamp) }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import RouteCard from '@/components/RouteCard.vue'
import AppIcon from '@/components/AppIcon.vue'
import { MOCK_STATIONS, MOCK_ROUTES } from '@/data/mock'

const store = useAppStore()
const router = useRouter()

const mockCrowds = ref<Record<string, number>>({})

const quickStats = [
  { icon: 'train', label: 'Active Routes', value: '8', color: 'text-blue-400', iconBg: 'bg-blue-500/20', delay: '0s' },
  { icon: 'pin', label: 'Stations Tracked', value: '31', color: 'text-green-400', iconBg: 'bg-green-500/20', delay: '0.05s' },
  { icon: 'users', label: 'Reports Today', value: '2.4K', color: 'text-yellow-400', iconBg: 'bg-yellow-500/20', delay: '0.1s' },
  { icon: 'bolt', label: 'Live Updates/min', value: '156', color: 'text-purple-400', iconBg: 'bg-purple-500/20', delay: '0.15s' },
]

const steps = [
  { icon: 'pin', title: 'Pick Your Route', desc: 'Select your jeepney, LRT, MRT, or bus route and station.', bg: 'bg-blue-500/20' },
  { icon: 'chart', title: 'Check In', desc: 'Report the current crowd level, wait time, or vehicle sighting.', bg: 'bg-green-500/20' },
  { icon: 'target', title: 'Plan Smart', desc: 'See real-time crowd data and choose the best time to travel.', bg: 'bg-purple-500/20' },
]

onMounted(async () => {
  await store.fetchFeed()
  // Generate mock crowd percentages
  store.routes.forEach((r) => {
    mockCrowds.value[r.id] = Math.floor(Math.random() * 80) + 10
  })
})

function getRandomCrowd(routeId: string): number {
  return mockCrowds.value[routeId] || Math.floor(Math.random() * 80) + 10
}

function goToRoute(id: string) {
  router.push(`/routes/${id}`)
}

function getStationName(id: string): string {
  return MOCK_STATIONS.find((s) => s.id === id)?.name || id
}

function getRouteName(id: string): string {
  return MOCK_ROUTES.find((r) => r.id === id)?.name || id
}

function crowdLevelColor(level: number): string {
  if (level >= 5) return 'text-red-400'
  if (level >= 4) return 'text-orange-400'
  if (level >= 3) return 'text-yellow-400'
  if (level >= 2) return 'text-green-400'
  return 'text-slate-400'
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'now'
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  return `${Math.floor(hours / 24)}d`
}
</script>
