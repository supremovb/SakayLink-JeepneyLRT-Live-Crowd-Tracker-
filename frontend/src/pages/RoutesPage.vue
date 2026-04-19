<template>
  <div class="page-container pb-24 md:pb-8">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="section-title">Transit Routes</h1>
      <p class="text-sm text-slate-400 mt-1">Browse all available routes with live crowd data</p>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3 mb-6">
      <!-- Search -->
      <div class="relative flex-1">
        <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
        <input
          v-model="store.searchQuery"
          type="text"
          placeholder="Search routes, stations..."
          class="input-field pl-10"
        />
      </div>

      <!-- Type filter -->
      <div class="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
        <button
          v-for="type in store.routeTypes"
          :key="type"
          @click="store.selectedRouteType = type"
          class="px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 inline-flex items-center gap-2"
          :class="store.selectedRouteType === type
            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
            : 'bg-slate-800/60 text-slate-400 border border-slate-700/50 hover:bg-slate-700/60'"
        >
          <svg v-if="type === 'all'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <AppIcon v-else :name="routeTypeIcon(type)" class="w-4 h-4" />
          <span>{{ type === 'all' ? 'All' : typeLabel(type) }}</span>
        </button>
      </div>
    </div>

    <!-- Routes Grid -->
    <div v-if="store.filteredRoutes.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <RouteCard
        v-for="route in store.filteredRoutes"
        :key="route.id"
        :route="route"
        :crowd-percentage="crowdMap[route.id]"
        @click="goToRoute(route.id)"
      />
    </div>

    <!-- Empty state -->
    <div v-else class="glass-card p-12 text-center">
      <div class="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-white mb-1">No routes found</h3>
      <p class="text-sm text-slate-400">Try a different search term or filter</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import RouteCard from '@/components/RouteCard.vue'
import AppIcon from '@/components/AppIcon.vue'

const store = useAppStore()
const router = useRouter()
const crowdMap = ref<Record<string, number>>({})

onMounted(() => {
  store.routes.forEach((r) => {
    crowdMap.value[r.id] = Math.floor(Math.random() * 80) + 10
  })
})

function routeTypeIcon(type: string): string {
  return { jeepney: 'jeepney', lrt: 'lrt', mrt: 'mrt', bus: 'bus' }[type] || 'route'
}

function typeLabel(type: string): string {
  return { jeepney: 'Jeepney', lrt: 'LRT', mrt: 'MRT', bus: 'Bus' }[type] || type
}

function goToRoute(id: string) {
  router.push(`/routes/${id}`)
}
</script>
