<template>
  <div class="page-container pb-24 md:pb-8">
    <!-- Back button + header -->
    <div class="flex items-center gap-3 mb-6">
      <button @click="$router.back()" class="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
        <svg class="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>
      <div v-if="route">
        <h1 class="section-title">{{ route.name }}</h1>
        <div class="flex items-center gap-2 mt-0.5">
          <span class="badge text-[10px]" :style="{ backgroundColor: route.color + '20', color: route.color }">
            {{ route.type.toUpperCase() }}
          </span>
          <span class="text-xs text-slate-500">{{ route.origin }} → {{ route.destination }}</span>
        </div>
      </div>
    </div>

    <div v-if="route" class="space-y-6">
      <!-- Route Info Cards -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="stat-card items-center text-center">
          <AppIcon name="time" class="w-6 h-6 text-blue-400 mx-auto mb-1" />
          <p class="text-lg font-bold text-white">{{ route.estimatedTravelMins }}<span class="text-sm text-slate-400">min</span></p>
          <p class="text-[10px] text-slate-500 uppercase">Travel Time</p>
        </div>
        <div class="stat-card items-center text-center">
          <AppIcon name="fare" class="w-6 h-6 text-green-400 mx-auto mb-1" />
          <p class="text-lg font-bold text-white">₱{{ route.fare }}</p>
          <p class="text-[10px] text-slate-500 uppercase">Fare</p>
        </div>
        <div class="stat-card items-center text-center">
          <AppIcon name="pin" class="w-6 h-6 text-cyan-400 mx-auto mb-1" />
          <p class="text-lg font-bold text-white">{{ route.stops.length }}</p>
          <p class="text-[10px] text-slate-500 uppercase">Stops</p>
        </div>
        <div class="stat-card items-center text-center">
          <AppIcon name="clock" class="w-6 h-6 text-purple-400 mx-auto mb-1" />
          <p class="text-sm font-bold text-white">{{ route.operatingHours.start }}-{{ route.operatingHours.end }}</p>
          <p class="text-[10px] text-slate-500 uppercase">Hours</p>
        </div>
      </div>

      <!-- Station Crowd Timeline -->
      <div>
        <h2 class="text-lg font-bold text-white mb-4">Stations & Crowd Levels</h2>
        
        <div class="relative">
          <!-- Timeline line -->
          <div class="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-800 sm:left-6"></div>

          <div v-for="(stop, index) in route.stops" :key="stop" class="relative flex items-start gap-4 mb-4 last:mb-0 group">
            <!-- Timeline dot -->
            <div class="relative z-10 flex-shrink-0">
              <div
                class="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300"
                :class="getStopDotClass(stop)"
                :style="{ borderColor: route.color }"
              >
                {{ index + 1 }}
              </div>
            </div>

            <!-- Station card -->
            <div class="flex-1 glass-card-hover p-4 -mt-1">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <h4 class="font-semibold text-white text-sm sm:text-base">{{ getStationName(stop) }}</h4>
                  <p class="text-[11px] text-slate-500 mt-0.5">{{ getStationType(stop) }}</p>
                </div>
                <CrowdBadge v-if="crowdReports[stop]" :status="crowdReports[stop].status" />
              </div>

              <div v-if="crowdReports[stop]" class="mt-3">
                <CrowdBar :percentage="crowdReports[stop].crowdPercentage" size="sm" :show-label="false" />
                <div class="flex items-center gap-4 mt-2 text-xs text-slate-400">
                  <span>{{ crowdReports[stop].crowdPercentage }}% full</span>
                  <span>~{{ crowdReports[stop].avgWaitTime }}min wait</span>
                  <span>{{ crowdReports[stop].activeCheckins }} reports</span>
                </div>
              </div>

              <div class="flex items-center gap-2 mt-3">
                <router-link
                  :to="`/checkin?route=${route.id}&station=${stop}`"
                  class="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
                >
                  Report Crowd →
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Check-in -->
      <div class="glass-card p-6">
        <h3 class="font-bold text-white mb-4 flex items-center gap-2">
          <svg class="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Quick Check-In
        </h3>
        <p class="text-sm text-slate-400 mb-4">Help fellow commuters by reporting the current conditions.</p>
        <router-link :to="`/checkin?route=${route.id}`" class="btn-primary inline-flex items-center gap-2">
          Check In to This Route
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import CrowdBar from '@/components/CrowdBar.vue'
import CrowdBadge from '@/components/CrowdBadge.vue'
import AppIcon from '@/components/AppIcon.vue'
import { MOCK_STATIONS } from '@/data/mock'
import { generateMockCrowdReport } from '@/data/mock'
import type { CrowdReport } from '@/types'

const appRoute = useRoute()
const store = useAppStore()
const crowdReports = ref<Record<string, CrowdReport>>({})

const route = computed(() => store.getRouteById(appRoute.params.id as string))

onMounted(async () => {
  if (route.value) {
    for (const stop of route.value.stops) {
      try {
        const report = await store.fetchCrowdReport(route.value.id, stop)
        if (report) crowdReports.value[stop] = report
      } catch {
        crowdReports.value[stop] = generateMockCrowdReport(route.value.id, stop)
      }
    }
  }
})

function getStationName(stopId: string): string {
  return MOCK_STATIONS.find((s) => s.id === stopId)?.name || stopId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function getStationType(stopId: string): string {
  const station = MOCK_STATIONS.find((s) => s.id === stopId)
  if (!station) return 'Stop'
  return { lrt: 'LRT Station', mrt: 'MRT Station', bus_stop: 'Bus Stop', jeepney_stop: 'Jeepney Stop' }[station.type] || 'Stop'
}

function getStopDotClass(stop: string): string {
  const report = crowdReports.value[stop]
  if (!report) return 'bg-slate-800 text-slate-400'
  if (report.crowdPercentage > 80) return 'bg-red-500/20 text-red-400'
  if (report.crowdPercentage > 50) return 'bg-yellow-500/20 text-yellow-400'
  return 'bg-green-500/20 text-green-400'
}
</script>
