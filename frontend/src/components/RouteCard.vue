<template>
  <div
    class="glass-card-hover p-5 cursor-pointer group"
    @click="$emit('click', route)"
  >
    <div class="flex items-start justify-between gap-3">
      <div class="flex items-center gap-3 min-w-0">
        <div
          class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
          :style="{ backgroundColor: route.color + '20' }"
        >
          <AppIcon :name="typeIcon" class="w-5 h-5" :style="{ color: route.color }" />
        </div>
        <div class="min-w-0">
          <h3 class="font-semibold text-white text-sm sm:text-base truncate">{{ route.name }}</h3>
          <p class="text-xs text-slate-400 mt-0.5">{{ route.origin }} → {{ route.destination }}</p>
        </div>
      </div>
      <span
        class="badge text-[10px] flex-shrink-0"
        :style="{ backgroundColor: route.color + '20', color: route.color }"
      >
        {{ route.type.toUpperCase() }}
      </span>
    </div>

    <div class="flex items-center gap-4 mt-4 text-xs text-slate-400">
      <div class="flex items-center gap-1">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        {{ route.estimatedTravelMins }} mins
      </div>
      <div class="flex items-center gap-1">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
        </svg>
        ₱{{ route.fare }}
      </div>
      <div class="flex items-center gap-1">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
        {{ route.stops.length }} stops
      </div>
    </div>

    <!-- Crowd preview if available -->
    <div v-if="crowdPercentage != null" class="mt-3">
      <CrowdBar :percentage="crowdPercentage ?? 0" size="sm" :show-label="false" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TransitRoute } from '@/types'
import CrowdBar from './CrowdBar.vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{
  route: TransitRoute
  crowdPercentage?: number | null
}>()

defineEmits<{
  click: [route: TransitRoute]
}>()

const typeIcon = computed(() => ({
  jeepney: 'jeepney',
  lrt: 'lrt',
  mrt: 'mrt',
  bus: 'bus',
}[props.route.type] || 'route'))
</script>
