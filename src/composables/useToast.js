import { ref } from 'vue'

const toastMessage = ref('')
const toastVisible = ref(false)
let timeoutId = null

export function useToast() {
  function showToast(message, duration = 2800) {
    toastMessage.value = message
    toastVisible.value = true
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      toastVisible.value = false
    }, duration)
  }

  return {
    toastMessage,
    toastVisible,
    showToast
  }
}
