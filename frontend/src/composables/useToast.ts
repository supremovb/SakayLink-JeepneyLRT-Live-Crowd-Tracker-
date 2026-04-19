import { ref } from 'vue'

interface Toast {
  id: number
  type: 'success' | 'error' | 'info'
  title: string
  message?: string
}

const toasts = ref<Toast[]>([])
let nextId = 0

export function useToast() {
  function addToast(type: Toast['type'], title: string, message?: string, duration = 4000) {
    const id = nextId++
    toasts.value.push({ id, type, title, message })
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration)
    }
  }

  function removeToast(id: number) {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index > -1) toasts.value.splice(index, 1)
  }

  function success(title: string, message?: string) {
    addToast('success', title, message)
  }

  function error(title: string, message?: string) {
    addToast('error', title, message)
  }

  function info(title: string, message?: string) {
    addToast('info', title, message)
  }

  return { toasts, addToast, removeToast, success, error, info }
}
