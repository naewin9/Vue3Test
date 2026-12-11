import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useConfirmStore = defineStore('confirm', () => {
  const show = ref(false)
  const title = ref('')
  const message = ref('')
  const icon = ref('mdi-help-circle-outline')
  const confirmText = ref('Confirm')
  const danger = ref(false)
  const onConfirm = ref(null)

function openDialog(options) {
  title.value = options.title
  message.value = options.message
  icon.value = options.icon
  confirmText.value = options.confirmText
  danger.value = options.danger
  onConfirm.value = options.onConfirm

  show.value = true
}

function cancel() {
  show.value = false
  onConfirm.value = null
}

function confirm() {
  if (onConfirm.value) {
    onConfirm.value()
  }

  cancel()
}
return { show,title,message,icon,confirmText,danger,openDialog,cancel,confirm}
})