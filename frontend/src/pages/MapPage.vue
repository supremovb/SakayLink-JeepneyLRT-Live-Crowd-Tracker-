<template>
  <div class="page-container pb-24 md:pb-8">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="section-title">Live Map</h1>
        <p class="text-sm text-slate-400 mt-1">Station locations and real-time crowd levels</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          v-for="filter in mapFilters"
          :key="filter.value"
          @click="activeFilter = filter.value"
          class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
          :class="activeFilter === filter.value
            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
            : 'bg-slate-800/60 text-slate-400 border border-slate-700/50 hover:bg-slate-700/60'"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <!-- Map Container -->
    <div class="glass-card overflow-hidden" style="height: calc(100vh - 220px); min-height: 400px;">
      <div ref="mapContainer" class="w-full h-full rounded-2xl" id="map-container">
        <!-- Fallback for non-Leaflet view -->
        <div class="w-full h-full flex items-center justify-center bg-slate-900/80 relative overflow-hidden">
          <!-- Simulated map grid background -->
          <div class="absolute inset-0 opacity-10">
            <div class="grid grid-cols-12 grid-rows-12 h-full w-full gap-px">
              <div v-for="i in 144" :key="i" class="bg-slate-600/30 rounded-sm"></div>
            </div>
          </div>

          <!-- Station markers -->
          <div class="absolute inset-0 p-8">
            <div
              v-for="station in filteredStations"
              :key="station.id"
              class="absolute cursor-pointer group"
              :style="getMarkerPosition(station)"
              @click="selectedStation = station"
            >
              <div class="relative">
                <div
                  class="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white shadow-lg transition-all duration-300 group-hover:scale-150"
                  :class="getMarkerColor(station)"
                ></div>
                <!-- Pulse for crowded -->
                <div
                  v-if="getCrowdLevel(station) > 70"
                  class="absolute inset-0 rounded-full animate-ping opacity-50"
                  :class="getMarkerColor(station)"
                ></div>
              </div>
              <!-- Label on hover -->
              <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="bg-slate-800 text-white text-[10px] font-medium px-2 py-1 rounded-lg whitespace-nowrap border border-slate-700">
                  {{ station.name }}
                  <span :class="getCrowdTextColor(station)">{{ getCrowdLevel(station) }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Map legend -->
          <div class="absolute bottom-4 left-4 glass-card p-3 text-xs space-y-1.5">
            <p class="font-semibold text-white mb-2">Crowd Level</p>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-green-500"></div>
              <span class="text-slate-400">Light (0-40%)</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span class="text-slate-400">Moderate (40-70%)</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-orange-500"></div>
              <span class="text-slate-400">Crowded (70-90%)</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
              <span class="text-slate-400">Packed (90%+)</span>
            </div>
          </div>

          <!-- Total station count -->
          <div class="absolute top-4 right-4 glass-card p-3 text-xs">
            <p class="text-slate-400"><strong class="text-white">{{ filteredStations.length }}</strong> stations shown</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Selected Station Popup -->
    <Transition name="slide-up">
      <div v-if="selectedStation" class="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50">
        <div class="glass-card p-5 border-blue-500/20">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-bold text-white">{{ selectedStation.name }}</h3>
              <p class="text-xs text-slate-400 mt-0.5">{{ stationType(selectedStation.type) }}</p>
            </div>
            <button @click="selectedStation = null" class="text-slate-500 hover:text-white">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="mt-3">
            <CrowdBar :percentage="getCrowdLevel(selectedStation)" />
          </div>

          <div class="grid grid-cols-3 gap-3 mt-3">
            <div class="text-center">
              <p class="text-lg font-bold" :class="getCrowdTextColor(selectedStation)">{{ getCrowdLevel(selectedStation) }}%</p>
              <p class="text-[10px] text-slate-500">Capacity</p>
            </div>
            <div class="text-center">
              <p class="text-lg font-bold text-white">{{ selectedStation.capacity }}</p>
              <p class="text-[10px] text-slate-500">Max Cap.</p>
            </div>
            <div class="text-center">
              <p class="text-lg font-bold text-white">{{ selectedStation.routeIds.length }}</p>
              <p class="text-[10px] text-slate-500">Routes</p>
            </div>
          </div>

          <div class="flex items-center gap-2 mt-3 flex-wrap">
            <span
              v-for="amenity in selectedStation.amenities"
              :key="amenity"
              class="badge bg-slate-800 text-slate-400 text-[10px] inline-flex items-center gap-1"
            >
              <AppIcon :name="amenityIcon(amenity)" class="w-3 h-3" />
              <span>{{ amenity.replace(/-/g, ' ') }}</span>
            </span>
          </div>

          <router-link
            :to="`/checkin?station=${selectedStation.id}&route=${selectedStation.routeIds[0]}`"
            class="btn-primary w-full mt-4 flex items-center justify-center gap-2 text-sm"
          >
            Check In Here
          </router-link>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/app'
import type { Station } from '@/types'
import CrowdBar from '@/components/CrowdBar.vue'
import AppIcon from '@/components/AppIcon.vue'

const store = useAppStore()
const selectedStation = ref<Station | null>(null)
const activeFilter = ref('all')
const crowdCache = ref<Record<string, number>>({})

// Pre-generate crowd levels
store.stations.forEach((s) => {
  crowdCache.value[s.id] = Math.floor(Math.random() * 85) + 5
})

const mapFilters = [
  { label: 'All', value: 'all' },
  { label: 'LRT', value: 'lrt' },
  { label: 'MRT', value: 'mrt' },
  { label: 'Bus', value: 'bus_stop' },
  { label: 'Jeep', value: 'jeepney_stop' },
]

const filteredStations = computed(() => {
  if (activeFilter.value === 'all') return store.stations
  return store.stations.filter((s) => s.type === activeFilter.value)
})

function getMarkerPosition(station: Station) {
  // Map lat/lng to percentage positions (Manila area: ~14.5-14.72 lat, ~120.97-121.12 lng)
  const minLat = 14.50, maxLat = 14.72
  const minLng = 120.96, maxLng = 121.13
  const top = 100 - ((station.lat - minLat) / (maxLat - minLat)) * 100
  const left = ((station.lng - minLng) / (maxLng - minLng)) * 100
  return {
    top: `${Math.max(5, Math.min(90, top))}%`,
    left: `${Math.max(5, Math.min(90, left))}%`,
  }
}

function getCrowdLevel(station: Station): number {
  return crowdCache.value[station.id] || 30
}

function getMarkerColor(station: Station): string {
  const level = getCrowdLevel(station)
  if (level > 90) return 'bg-red-500'
  if (level > 70) return 'bg-orange-500'
  if (level > 40) return 'bg-yellow-500'
  return 'bg-green-500'
}

function getCrowdTextColor(station: Station): string {
  const level = getCrowdLevel(station)
  if (level > 90) return 'text-red-400'
  if (level > 70) return 'text-orange-400'
  if (level > 40) return 'text-yellow-400'
  return 'text-green-400'
}

function stationType(type: string): string {
  return { lrt: 'LRT Station', mrt: 'MRT Station', bus_stop: 'Bus Stop', jeepney_stop: 'Jeepney Stop' }[type] || 'Station'
}

function amenityIcon(amenity: string): string {
  const map: Record<string, string> = {
    restroom: 'restroom',
    wifi: 'wifi',
    parking: 'parking',
    'food-court': 'food',
    'transfer-point': 'transfer',
    'loading-area': 'stop',
    'waiting-shed': 'shelter',
    'mall-access': 'mall',
  }
  return map[amenity] || 'route'
}
</script>

<style scoped>
.slide-up-enter-active { transition: all 0.3s ease-out; }
.slide-up-leave-active { transition: all 0.2s ease-in; }
.slide-up-enter-from { opacity: 0; transform: translateY(20px); }
.slide-up-leave-to { opacity: 0; transform: translateY(20px); }
</style>
