import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNotificationStore = defineStore('notification', () => {
  const show = ref(false)
  const title = ref('')
  const message = ref('')
  const type = ref('success')

  function showNotification(notification) {
    title.value = notification.title
    message.value = notification.message
    type.value = notification.type
    show.value = true
  }

  return { show, title, message, type, showNotification }
})