<template>
  <div class="page-container pb-24 md:pb-8">
    <h1 class="section-title mb-6">Check In</h1>

    <div class="max-w-2xl mx-auto space-y-6">
      <!-- Step 1: Select Route -->
      <div class="glass-card p-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">1</div>
          <h2 class="font-bold text-white">Select Route</h2>
        </div>
        <select v-model="selectedRouteId" class="input-field">
          <option value="">Choose a route...</option>
          <option v-for="route in store.routes" :key="route.id" :value="route.id">
            {{ typeLabel(route.type) }} · {{ route.name }}
          </option>
        </select>
      </div>

      <!-- Step 2: Select Station -->
      <div class="glass-card p-6" :class="{ 'opacity-50 pointer-events-none': !selectedRouteId }">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">2</div>
          <h2 class="font-bold text-white">Select Station</h2>
        </div>
        <select v-model="selectedStationId" class="input-field">
          <option value="">Choose a station...</option>
          <option v-for="stop in availableStops" :key="stop.id" :value="stop.id">
            {{ stop.name }}
          </option>
        </select>
      </div>

      <!-- Step 3: Rate Crowd -->
      <div class="glass-card p-6" :class="{ 'opacity-50 pointer-events-none': !selectedStationId }">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">3</div>
          <h2 class="font-bold text-white">How crowded is it?</h2>
        </div>

        <div class="grid grid-cols-5 gap-2 sm:gap-3">
          <button
            v-for="level in crowdLevels"
            :key="level.value"
            @click="crowdLevel = level.value"
            class="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl border transition-all duration-200"
            :class="crowdLevel === level.value
              ? `${level.activeBg} ${level.activeBorder} scale-105`
              : 'border-slate-700/50 bg-slate-800/40 hover:bg-slate-800/80'"
          >
            <div class="flex items-end gap-1 h-8 sm:h-9">
              <span
                v-for="bar in 5"
                :key="bar"
                class="w-1.5 sm:w-2 rounded-sm transition-all duration-200"
                :class="crowdLevel === level.value && bar <= level.value ? level.barColor : 'bg-slate-700'"
                :style="{ height: `${8 + bar * 4}px` }"
              ></span>
            </div>
            <span class="text-[10px] sm:text-xs font-medium" :class="crowdLevel === level.value ? level.activeText : 'text-slate-400'">{{ level.label }}</span>
          </button>
        </div>
      </div>

      <!-- Step 4: Additional Info -->
      <div class="glass-card p-6" :class="{ 'opacity-50 pointer-events-none': !crowdLevel }">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">4</div>
          <h2 class="font-bold text-white">Additional Details</h2>
          <span class="text-xs text-slate-500">(optional)</span>
        </div>

        <div class="space-y-4">
          <!-- Wait time -->
          <div>
            <label class="block text-sm text-slate-300 mb-2">Estimated wait time</label>
            <div class="flex items-center gap-3">
              <input
                v-model.number="waitTime"
                type="range"
                min="0"
                max="60"
                step="1"
                class="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <span class="text-sm font-bold text-white w-16 text-right">{{ waitTime }} min</span>
            </div>
          </div>

          <!-- Vehicle spotted -->
          <div class="flex items-center justify-between">
            <label class="text-sm text-slate-300">Vehicle spotted nearby?</label>
            <button
              @click="vehicleSpotted = !vehicleSpotted"
              class="w-12 h-7 rounded-full transition-all duration-200 relative"
              :class="vehicleSpotted ? 'bg-green-500' : 'bg-slate-700'"
            >
              <div
                class="w-5 h-5 rounded-full bg-white absolute top-1 transition-all duration-200"
                :class="vehicleSpotted ? 'left-6' : 'left-1'"
              ></div>
            </button>
          </div>

          <!-- Comment -->
          <div>
            <label class="block text-sm text-slate-300 mb-2">Comment</label>
            <textarea
              v-model="comment"
              rows="2"
              placeholder="Any additional info for fellow commuters..."
              class="input-field resize-none"
              maxlength="200"
            ></textarea>
            <p class="text-[10px] text-slate-600 mt-1 text-right">{{ comment.length }}/200</p>
          </div>
        </div>
      </div>

      <!-- Submit -->
      <button
        @click="handleSubmit"
        :disabled="!canSubmit || submitting"
        class="btn-primary w-full flex items-center justify-center gap-2 text-base py-4"
      >
        <svg v-if="!submitting" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
        </svg>
        <svg v-else class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
        {{ submitting ? 'Submitting...' : 'Submit Check-In' }}
      </button>

      <!-- Success state -->
      <Transition name="fade">
        <div v-if="showSuccess" class="glass-card p-6 border-green-500/30 text-center">
          <div class="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
            <svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
          </div>
          <h3 class="text-lg font-bold text-white">Salamat, commuter!</h3>
          <p class="text-sm text-slate-400 mt-1">Your report helps thousands of fellow commuters plan better.</p>
          <div class="flex items-center justify-center gap-3 mt-4">
            <button @click="resetForm" class="btn-secondary text-sm">Report Another</button>
            <router-link to="/routes" class="btn-ghost text-sm">Browse Routes</router-link>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/composables/useToast'
import { MOCK_STATIONS } from '@/data/mock'

const appRoute = useRoute()
const store = useAppStore()
const toast = useToast()

const selectedRouteId = ref('')
const selectedStationId = ref('')
const crowdLevel = ref<number>(0)
const waitTime = ref(5)
const vehicleSpotted = ref(false)
const comment = ref('')
const submitting = ref(false)
const showSuccess = ref(false)

const crowdLevels = [
  { value: 1, label: 'Empty', activeBg: 'bg-green-500/10', activeBorder: 'border-green-500/50', activeText: 'text-green-400', barColor: 'bg-green-400' },
  { value: 2, label: 'Light', activeBg: 'bg-green-500/10', activeBorder: 'border-green-500/50', activeText: 'text-green-400', barColor: 'bg-green-400' },
  { value: 3, label: 'Normal', activeBg: 'bg-yellow-500/10', activeBorder: 'border-yellow-500/50', activeText: 'text-yellow-400', barColor: 'bg-yellow-400' },
  { value: 4, label: 'Crowded', activeBg: 'bg-orange-500/10', activeBorder: 'border-orange-500/50', activeText: 'text-orange-400', barColor: 'bg-orange-400' },
  { value: 5, label: 'Packed', activeBg: 'bg-red-500/10', activeBorder: 'border-red-500/50', activeText: 'text-red-400', barColor: 'bg-red-400' },
]

const availableStops = computed(() => {
  const route = store.getRouteById(selectedRouteId.value)
  if (!route) return []
  return route.stops.map((stopId) => {
    const station = MOCK_STATIONS.find((s) => s.id === stopId)
    return {
      id: stopId,
      name: station?.name || stopId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    }
  })
})

const canSubmit = computed(() => selectedRouteId.value && selectedStationId.value && crowdLevel.value > 0)

onMounted(() => {
  const routeParam = appRoute.query.route as string
  const stationParam = appRoute.query.station as string
  if (routeParam) selectedRouteId.value = routeParam
  if (stationParam) selectedStationId.value = stationParam
})

async function handleSubmit() {
  if (!canSubmit.value) return
  submitting.value = true

  try {
    await store.submitCheckin({
      routeId: selectedRouteId.value,
      stationId: selectedStationId.value,
      crowdLevel: crowdLevel.value,
      waitTimeMins: waitTime.value,
      comment: comment.value || undefined,
      vehicleSpotted: vehicleSpotted.value || undefined,
    })
    showSuccess.value = true
    toast.success('Check-in submitted!', 'Salamat for helping fellow commuters.')
  } catch {
    toast.error('Failed to submit', 'Please try again.')
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  selectedRouteId.value = ''
  selectedStationId.value = ''
  crowdLevel.value = 0
  waitTime.value = 5
  vehicleSpotted.value = false
  comment.value = ''
  showSuccess.value = false
}

function typeLabel(type: string): string {
  return { jeepney: 'Jeepney', lrt: 'LRT', mrt: 'MRT', bus: 'Bus' }[type] || 'Route'
}
</script>

<style scoped>
.fade-enter-active { transition: all 0.3s ease-out; }
.fade-leave-active { transition: all 0.2s ease-in; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(10px); }
</style>
