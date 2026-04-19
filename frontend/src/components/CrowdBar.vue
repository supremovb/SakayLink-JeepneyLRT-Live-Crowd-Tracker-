<template>
  <div class="relative w-full rounded-full overflow-hidden" :class="sizeClass">
    <div class="absolute inset-0 bg-slate-800 rounded-full"></div>
    <div
      class="absolute inset-0 rounded-full transition-all duration-700 ease-out"
      :class="barColor"
      :style="{ width: `${percentage}%` }"
    ></div>
    <div v-if="showLabel" class="relative z-10 flex items-center justify-center h-full">
      <span class="text-xs font-bold text-white drop-shadow-sm">{{ percentage }}%</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  percentage: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}>(), {
  size: 'md',
  showLabel: true,
})

const sizeClass = computed(() => ({
  sm: 'h-2',
  md: 'h-5',
  lg: 'h-7',
}[props.size]))

const barColor = computed(() => {
  if (props.percentage > 90) return 'bg-gradient-to-r from-red-600 to-red-500'
  if (props.percentage > 70) return 'bg-gradient-to-r from-orange-600 to-orange-500'
  if (props.percentage > 40) return 'bg-gradient-to-r from-yellow-600 to-yellow-500'
  if (props.percentage > 10) return 'bg-gradient-to-r from-green-600 to-green-500'
  return 'bg-gradient-to-r from-slate-600 to-slate-500'
})
</script>
