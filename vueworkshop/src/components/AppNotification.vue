<template>
  <v-snackbar
    v-model="show"
    :timeout="4000"
    color="white"
    bottom
    right
    outlined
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

      <v-btn icon small color="#777" @click="show = false">
        <v-icon>mdi-close</v-icon>
      </v-btn>

    </div>

  </v-snackbar>
</template>

<script>
import { EventBus } from '@/EventBus';

export default {
  name: 'AppNotification',

  data() {
    return {
      show: false,
      title: '',
      message: '',
      type: 'success'
    };
  },

  created() {
    EventBus.$on('notify', this.showNotification);
  },

  beforeDestroy() {
    EventBus.$off('notify', this.showNotification);
  },

  methods: {
    showNotification(notification) {
      this.title = notification.title;
      this.message = notification.message;
      this.type = notification.type;
      this.show = true;
    }
  }
};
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

.paper-notification ::v-deep .v-snack__wrapper {
  background-color: #fff !important;
  border: 1px solid #999 !important;
  border-radius: 6px;
}

</style>