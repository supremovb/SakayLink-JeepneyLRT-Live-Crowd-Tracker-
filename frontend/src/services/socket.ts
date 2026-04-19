import { io, Socket } from 'socket.io-client'
import { ref } from 'vue'

const socket = ref<Socket | null>(null)
const connected = ref(false)

export function useSocket() {
  function connect() {
    if (socket.value?.connected) return

    socket.value = io('/realtime', {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    })

    socket.value.on('connect', () => {
      connected.value = true
      console.log('🔌 WebSocket connected')
    })

    socket.value.on('disconnect', () => {
      connected.value = false
      console.log('🔌 WebSocket disconnected')
    })
  }

  function disconnect() {
    socket.value?.disconnect()
    socket.value = null
    connected.value = false
  }

  function subscribeRoute(routeId: string) {
    socket.value?.emit('subscribe:route', { routeId })
  }

  function subscribeStation(routeId: string, stationId: string) {
    socket.value?.emit('subscribe:station', { routeId, stationId })
  }

  function onCrowdUpdate(callback: (data: any) => void) {
    socket.value?.on('crowd:update', callback)
  }

  function onSightingUpdate(callback: (data: any) => void) {
    socket.value?.on('sighting:update', callback)
  }

  function onFeedUpdate(callback: (data: any) => void) {
    socket.value?.on('feed:update', callback)
  }

  function emitCheckin(data: any) {
    socket.value?.emit('checkin', data)
  }

  function emitSighting(data: any) {
    socket.value?.emit('sighting', data)
  }

  return {
    socket,
    connected,
    connect,
    disconnect,
    subscribeRoute,
    subscribeStation,
    onCrowdUpdate,
    onSightingUpdate,
    onFeedUpdate,
    emitCheckin,
    emitSighting,
  }
}
