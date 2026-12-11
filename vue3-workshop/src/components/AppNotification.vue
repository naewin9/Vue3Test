<template>
  <v-snackbar
    v-model="show"
    :timeout="4000"
    color="white"
    location="bottom end"
    variant="outlined"
    class="paper-notification"
  >

    <div class="notification-content">

      <v-icon
        :color="type === 'success' ? '#65856d' : '#b45b5b'"
        size="28"
      >
        {{ type === 'success'
          ? 'mdi-check-circle-outline'
          : 'mdi-alert-circle-outline' }}
      </v-icon>

      <div class="notification-text">

        <div class="notification-title">
          {{ title }}
        </div>

        <div class="notification-message">
          {{ message }}
        </div>

      </div>

      <v-btn icon size="small" color="#777" @click="show = false">
        <v-icon>mdi-close</v-icon>
      </v-btn>

    </div>

  </v-snackbar>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useNotificationStore } from '@/stores/notification'

const notificationStore = useNotificationStore()

const { show, title, message, type } = storeToRefs(notificationStore)
</script>

<style scoped>

.notification-content {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 6px;
}

.notification-text {
  flex: 1;
}

.notification-title {
  font-size: 20px;
  color: #252525;
  margin-bottom: 4px;
}

.notification-message {
  font-size: 14px;
  color: #777;
}

.paper-notification :deep(.v-snackbar__wrapper) {
  background-color: #fff !important;
  border: 1px solid #999 !important;
  border-radius: 6px;
}

</style>