<template>
  <span
    class="badge"
    :class="statusClass"
  >
    <span class="w-1.5 h-1.5 rounded-full mr-1.5" :class="dotClass"></span>
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: 'empty' | 'light' | 'moderate' | 'crowded' | 'packed'
}>()

const statusClass = computed(() => `crowd-${props.status}`)

const dotClass = computed(() => ({
  empty: 'bg-slate-400',
  light: 'bg-green-400',
  moderate: 'bg-yellow-400',
  crowded: 'bg-orange-400',
  packed: 'bg-red-400 animate-pulse',
}[props.status]))

const label = computed(() => ({
  empty: 'Empty',
  light: 'Light',
  moderate: 'Moderate',
  crowded: 'Crowded',
  packed: 'Packed',
}[props.status]))
</script>
