import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAlertStore = defineStore('alertStore', () => {
  const show = ref(false)
  const type = ref('success')
  const message = ref('')
  const duration = ref(5000)

  let timeout = null

  const showAlert = (status, text, time = 5000) => {
    // Clear previous timeout
    if (timeout) {
      clearTimeout(timeout)
    }

    type.value = status
    message.value = text
    duration.value = time
    show.value = true

    timeout = setTimeout(() => {
      closeAlert()
    }, time)
  }

  const closeAlert = () => {
    show.value = false

    if (timeout) {
      clearTimeout(timeout)
      timeout = null
    }
  }

  const success = (text, time = 5000) => {
    showAlert('success', text, time)
  }

  const error = (text, time = 5000) => {
    showAlert('error', text, time)
  }

  const warning = (text, time = 5000) => {
    showAlert('warning', text, time)
  }

  const info = (text, time = 5000) => {
    showAlert('info', text, time)
  }

  return {
    show,
    type,
    message,
    duration,
    showAlert,
    closeAlert,
    success,
    error,
    warning,
    info,
  }
})
