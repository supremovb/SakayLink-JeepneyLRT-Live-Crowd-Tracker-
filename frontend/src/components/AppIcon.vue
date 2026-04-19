<template>
  <svg v-if="icon === 'lrt' || icon === 'mrt' || icon === 'train'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-1.5-1.5v-7.5a5.25 5.25 0 1 1 10.5 0v7.5a1.5 1.5 0 0 1-1.5 1.5h-7.5Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M9 21l1.5-2.25M15 21l-1.5-2.25M9.75 14.25h.008v.008H9.75v-.008Zm4.5 0h.008v.008h-.008v-.008Z" />
  </svg>

  <svg v-else-if="icon === 'bus'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75v1.5m7.5-1.5v1.5m-9-12.75h10.5a1.5 1.5 0 0 1 1.5 1.5v6.75a3 3 0 0 1-3 3H8.25a3 3 0 0 1-3-3V9a1.5 1.5 0 0 1 1.5-1.5Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 12h9m-7.5 3.75h.008v.008H9v-.008Zm6 0h.008v.008H15v-.008ZM7.5 7.5V6A1.5 1.5 0 0 1 9 4.5h6A1.5 1.5 0 0 1 16.5 6v1.5" />
  </svg>

  <svg v-else-if="icon === 'jeepney'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 11.25 5.25 7.5A2.25 2.25 0 0 1 7.34 6h9.32a2.25 2.25 0 0 1 2.09 1.5l1.5 3.75v5.25a1.5 1.5 0 0 1-1.5 1.5h-.75v1.5m-12 0V18h12" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 12.75h16.5M7.5 15.75h.008v.008H7.5v-.008Zm9 0h.008v.008H16.5v-.008ZM6 9.75h12" />
  </svg>

  <svg v-else-if="icon === 'route' || icon === 'map'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M9 19.5 3.75 21V6L9 4.5m0 15 6-1.5m-6 1.5v-15m6 13.5 5.25 1.5V4.5L15 3m0 15V3" />
  </svg>

  <svg v-else-if="icon === 'pin' || icon === 'station'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>

  <svg v-else-if="icon === 'users'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.39 9.39 0 0 0 3-.47 4.5 4.5 0 0 0-7.5-2.13M18 18.72v.03c0 .75-.08 1.49-.22 2.19M18 18.72a8.96 8.96 0 0 0-6-2.22 8.96 8.96 0 0 0-6 2.22m0 0a9.39 9.39 0 0 1-3-.47 4.5 4.5 0 0 1 7.5-2.13M6 18.72v.03c0 .75.08 1.49.22 2.19M15 7.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 2.25a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
  </svg>

  <svg v-else-if="icon === 'flame' || icon === 'hot'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047A8.287 8.287 0 0 0 9 9.6a8.983 8.983 0 0 1 3.362-6.867 8.21 8.21 0 0 0 3 2.48Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.989 5.989 0 0 0-1.925 3.546 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
  </svg>

  <svg v-else-if="icon === 'bolt' || icon === 'activity'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M13 2.25 6.75 12h4.5L11 21.75 17.25 12h-4.5L13 2.25Z" />
  </svg>

  <svg v-else-if="icon === 'chart' || icon === 'checkin'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
  </svg>

  <svg v-else-if="icon === 'eye' || icon === 'sighting'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>

  <svg v-else-if="icon === 'inbox' || icon === 'empty'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.154v-5.1A2.25 2.25 0 0 0 18 6.804H6a2.25 2.25 0 0 0-2.25 2.25v5.1m16.5 0-.414 1.656A2.25 2.25 0 0 1 17.653 18H6.347a2.25 2.25 0 0 1-2.183-1.69l-.414-1.656m16.5 0H15.75a.75.75 0 0 0-.75.75 1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5.75.75 0 0 0-.75-.75H3.75" />
  </svg>

  <svg v-else-if="icon === 'time'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2.25m5.25-2.25a9.25 9.25 0 1 1-18.5 0 9.25 9.25 0 0 1 18.5 0Z" />
  </svg>

  <svg v-else-if="icon === 'fare'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75h19.5v10.5H2.25V6.75Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 10.5h.008v.008H6.75V10.5Zm10.5 0h.008v.008h-.008V10.5ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
  </svg>

  <svg v-else-if="icon === 'clock'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>

  <svg v-else-if="icon === 'target'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6.75 6.75 0 1 0 0-13.5 6.75 6.75 0 0 0 0 13.5Z" />
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0-12v2.25m0 13.5V21m9-9h-2.25M5.25 12H3" />
  </svg>

  <svg v-else-if="icon === 'restroom'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5A1.5 1.5 0 1 1 6 4.5a1.5 1.5 0 0 1 3 0Zm9 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM7.5 8.25v11.25m0-6H4.5m3 0h3m6-5.25v11.25m0-6H13.5m3 0h3" />
  </svg>

  <svg v-else-if="icon === 'wifi'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M8.288 14.134a5.25 5.25 0 0 1 7.424 0M5.106 10.952a9.75 9.75 0 0 1 13.788 0M1.924 7.77a14.25 14.25 0 0 1 20.152 0M12 18.75h.008v.008H12v-.008Z" />
  </svg>

  <svg v-else-if="icon === 'parking'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 19.5V4.5h5.25a3.75 3.75 0 1 1 0 7.5H7.5" />
  </svg>

  <svg v-else-if="icon === 'food'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v8.25M9.75 3v8.25M6.75 7.5h3M15 3v18m0-10.5a3 3 0 1 0 0-6v6Z" />
  </svg>

  <svg v-else-if="icon === 'transfer'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 7.5h10.75m0 0L15.75 5.25m2.5 2.25-2.5 2.25M16.5 16.5H5.75m0 0 2.5-2.25m-2.5 2.25 2.5 2.25" />
  </svg>

  <svg v-else-if="icon === 'stop' || icon === 'loading'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V4.5m6 2.25V4.5M4.5 9h15v8.25a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 17.25V9Z" />
  </svg>

  <svg v-else-if="icon === 'shelter'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 10.5 12 3.75l8.25 6.75M6.75 9.75V20.25M17.25 9.75V20.25M8.25 20.25h7.5" />
  </svg>

  <svg v-else-if="icon === 'mall'" :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5l-1.5 12H5.25l-1.5-12ZM9 6.75V5.25a3 3 0 1 1 6 0v1.5" />
  </svg>

  <svg v-else :class="classes" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  name: string
  class?: string
}>(), {
  class: 'w-5 h-5',
})

const icon = computed(() => props.name)
const classes = computed(() => props.class)
</script>
