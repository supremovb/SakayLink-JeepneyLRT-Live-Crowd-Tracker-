<template>
  <div class="glass-card p-5">
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center" :class="typeIconBg">
          <AppIcon :name="typeIcon" class="w-4 h-4 text-white" />
        </div>
        <div>
          <h4 class="font-semibold text-sm text-white">{{ report.stationName }}</h4>
          <p class="text-[11px] text-slate-500">{{ report.routeName }}</p>
        </div>
      </div>
      <CrowdBadge :status="report.status" />
    </div>

    <CrowdBar :percentage="report.crowdPercentage" class="mb-3" />

    <div class="grid grid-cols-3 gap-3">
      <div class="text-center">
        <p class="text-lg font-bold" :class="crowdColor">{{ report.crowdPercentage }}%</p>
        <p class="text-[10px] text-slate-500 uppercase tracking-wider">Capacity</p>
      </div>
      <div class="text-center">
        <p class="text-lg font-bold text-white">{{ report.avgWaitTime }}<span class="text-xs text-slate-400">m</span></p>
        <p class="text-[10px] text-slate-500 uppercase tracking-wider">Avg Wait</p>
      </div>
      <div class="text-center">
        <p class="text-lg font-bold text-white">{{ report.activeCheckins }}</p>
        <p class="text-[10px] text-slate-500 uppercase tracking-wider">Reports</p>
      </div>
    </div>

    <!-- Trend indicator -->
    <div class="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
      <div class="flex items-center gap-1.5">
        <svg v-if="report.trend === 'increasing'" class="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
        </svg>
        <svg v-else-if="report.trend === 'decreasing'" class="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0 3.182-5.511m-3.182 5.51-5.511-3.181" />
        </svg>
        <svg v-else class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
        <span class="text-xs" :class="{
          'text-red-400': report.trend === 'increasing',
          'text-green-400': report.trend === 'decreasing',
          'text-slate-400': report.trend === 'stable',
        }">{{ report.trend }}</span>
      </div>
      <span class="text-[10px] text-slate-600">{{ timeAgo(report.updatedAt) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CrowdReport } from '@/types'
import CrowdBar from './CrowdBar.vue'
import CrowdBadge from './CrowdBadge.vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{
  report: CrowdReport
}>()

const typeIconBg = computed(() => {
  if (props.report.routeId.includes('lrt')) return 'bg-green-500/20'
  if (props.report.routeId.includes('mrt')) return 'bg-blue-500/20'
  if (props.report.routeId.includes('bus')) return 'bg-cyan-500/20'
  return 'bg-yellow-500/20'
})

const typeIcon = computed(() => {
  if (props.report.routeId.includes('lrt')) return 'lrt'
  if (props.report.routeId.includes('mrt')) return 'mrt'
  if (props.report.routeId.includes('bus')) return 'bus'
  return 'jeepney'
})

const crowdColor = computed(() => {
  if (props.report.crowdPercentage > 90) return 'text-red-400'
  if (props.report.crowdPercentage > 70) return 'text-orange-400'
  if (props.report.crowdPercentage > 40) return 'text-yellow-400'
  if (props.report.crowdPercentage > 10) return 'text-green-400'
  return 'text-slate-400'
})

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}
</script>
