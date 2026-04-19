<template>
  <div class="page-container pb-24 md:pb-8">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="section-title">Live Activity</h1>
        <p class="text-sm text-slate-400 mt-1">Real-time commuter reports and vehicle sightings</p>
      </div>
      <div class="flex items-center gap-2">
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
        </span>
        <span class="text-xs text-green-400 font-medium">Live</span>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
      <button
        v-for="filter in feedFilters"
        :key="filter.value"
        @click="activeFilter = filter.value"
        class="px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all inline-flex items-center gap-2"
        :class="activeFilter === filter.value
          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
          : 'bg-slate-800/60 text-slate-400 border border-slate-700/50 hover:bg-slate-700/60'"
      >
        <AppIcon :name="filter.icon" class="w-4 h-4" />
        <span>{{ filter.label }}</span>
      </button>
    </div>

    <!-- Feed List -->
    <div class="space-y-3">
      <TransitionGroup name="feed">
        <div
          v-for="(item, i) in filteredFeed"
          :key="i"
          class="glass-card-hover p-4 sm:p-5"
        >
          <div class="flex items-start gap-3 sm:gap-4">
            <!-- Icon -->
            <div
              class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              :class="item.type === 'checkin' ? 'bg-blue-500/15 text-blue-400' : 'bg-green-500/15 text-green-400'"
            >
              <AppIcon :name="item.type === 'checkin' ? 'checkin' : 'sighting'" class="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <p class="text-sm sm:text-base font-medium text-white">
                    <span v-if="item.type === 'checkin'">
                      Crowd Report:
                      <span class="font-bold" :class="crowdLevelStyle(item.crowdLevel || 3)">
                        {{ crowdLevelText(item.crowdLevel || 3) }}
                      </span>
                    </span>
                    <span v-else>
                      Vehicle Spotted
                      <span class="text-green-400 font-bold">~{{ item.estimatedArrivalMins }}min</span>
                      away
                      <span class="text-slate-400">({{ item.direction }})</span>
                    </span>
                  </p>
                  <p class="text-xs text-slate-500 mt-0.5">
                    {{ getStationName(item.stationId) }} · {{ getRouteName(item.routeId) }}
                  </p>
                </div>
                <span class="text-[10px] text-slate-600 flex-shrink-0 mt-0.5">{{ timeAgo(item.timestamp) }}</span>
              </div>

              <!-- Comment -->
              <p v-if="item.comment" class="text-sm text-slate-300 mt-2 bg-slate-800/40 rounded-lg px-3 py-2 italic">
                "{{ item.comment }}"
              </p>

              <!-- Crowd level visualization for check-ins -->
              <div v-if="item.type === 'checkin' && item.crowdLevel" class="mt-3 flex items-center gap-2">
                <div class="flex gap-1">
                  <div
                    v-for="level in 5"
                    :key="level"
                    class="w-6 h-6 sm:w-8 sm:h-2 rounded-full sm:rounded-md transition-all duration-300"
                    :class="level <= (item.crowdLevel || 0) ? crowdDotColor(item.crowdLevel || 0) : 'bg-slate-800'"
                  ></div>
                </div>
                <span class="text-xs text-slate-500">Level {{ item.crowdLevel }}/5</span>
              </div>

              <!-- Action buttons -->
              <div class="flex items-center gap-3 mt-3">
                <button class="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-400 transition-colors">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m7.846 2.47H16.5" />
                  </svg>
                  Helpful
                </button>
                <button class="flex items-center gap-1 text-xs text-slate-500 hover:text-yellow-400 transition-colors">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5" />
                  </svg>
                  Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </TransitionGroup>
    </div>

    <!-- Empty state -->
    <div v-if="!filteredFeed.length" class="glass-card p-12 text-center mt-4">
      <div class="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
        <AppIcon name="inbox" class="w-7 h-7 text-slate-500" />
      </div>
      <h3 class="text-lg font-semibold text-white mb-1">No activity yet</h3>
      <p class="text-sm text-slate-400">Be the first to report the crowd conditions!</p>
      <router-link to="/checkin" class="btn-primary inline-flex items-center gap-2 mt-4">
        Check In Now
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'
import AppIcon from '@/components/AppIcon.vue'
import { MOCK_STATIONS, MOCK_ROUTES } from '@/data/mock'

const store = useAppStore()
const activeFilter = ref('all')

const feedFilters = [
  { label: 'All', value: 'all', icon: 'route' },
  { label: 'Check-ins', value: 'checkin', icon: 'checkin' },
  { label: 'Sightings', value: 'sighting', icon: 'sighting' },
]

onMounted(async () => {
  await store.fetchFeed()
})

const filteredFeed = computed(() => {
  if (activeFilter.value === 'all') return store.feed
  return store.feed.filter((item) => item.type === activeFilter.value)
})

function getStationName(id: string): string {
  return MOCK_STATIONS.find((s) => s.id === id)?.name || id
}

function getRouteName(id: string): string {
  return MOCK_ROUTES.find((r) => r.id === id)?.name || id
}

function crowdLevelText(level: number): string {
  return ['', 'Empty', 'Light', 'Moderate', 'Crowded', 'Packed'][level] || 'Unknown'
}

function crowdLevelStyle(level: number): string {
  if (level >= 5) return 'text-red-400'
  if (level >= 4) return 'text-orange-400'
  if (level >= 3) return 'text-yellow-400'
  if (level >= 2) return 'text-green-400'
  return 'text-slate-400'
}

function crowdDotColor(level: number): string {
  if (level >= 5) return 'bg-red-500'
  if (level >= 4) return 'bg-orange-500'
  if (level >= 3) return 'bg-yellow-500'
  if (level >= 2) return 'bg-green-500'
  return 'bg-slate-600'
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}
</script>

<style scoped>
.feed-enter-active { transition: all 0.4s ease-out; }
.feed-leave-active { transition: all 0.2s ease-in; }
.feed-enter-from { opacity: 0; transform: translateY(-15px); }
.feed-leave-to { opacity: 0; transform: translateX(20px); }
.feed-move { transition: transform 0.3s ease; }
</style>
