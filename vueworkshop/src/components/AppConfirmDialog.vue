<template>
  <v-dialog v-model="show" max-width="420" persistent>

    <v-card outlined class="confirm-card">

      <div class="confirm-heading">
        <v-icon size="28" :color="danger ? '#b45b5b' : '#252525'">
          {{ icon }}
        </v-icon>

        <h2>{{ title }}</h2>

      </div>

      <p class="confirm-message">
        {{ message }}
      </p>

      <v-divider></v-divider>

      <div class="confirm-actions">

        <v-btn outlined color="black" @click="cancel"> Cancel </v-btn>

        <v-btn outlined :color="danger ? '#b45b5b' : 'black'" @click="confirm">
          {{ confirmText }}
        </v-btn>

      </div>

    </v-card>

  </v-dialog>
</template>

<script>
import { EventBus } from '@/EventBus';

export default {
  name: 'AppConfirmDialog',

  data() {
    return {
      show: false,
      title: '',
      message: '',
      icon: 'mdi-help-circle-outline',
      confirmText: 'Confirm',
      danger: false,
      onConfirm: null
    };
  },

  created() {
    EventBus.$on('confirm', this.openDialog);
  },

  beforeDestroy() {
    EventBus.$off('confirm', this.openDialog);
  },

  methods: {

    openDialog(options) {
      this.title = options.title;
      this.message = options.message;
      this.icon = options.icon || 'mdi-help-circle-outline';
      this.confirmText = options.confirmText || 'Confirm';
      this.danger = options.danger || false;
      this.onConfirm = options.onConfirm;

      this.show = true;
    },

    cancel() {
      this.show = false;
      this.onConfirm = null;
    },

    confirm() {
      const action = this.onConfirm;

      this.show = false;
      this.onConfirm = null;

      if (action) {
        action();
      }
    }

  }
};
</script>

<style scoped>

.confirm-card {
  padding: 24px;
  background-color: #fff;
  border: 1px solid #999;
  border-radius: 6px;
  color: #252525;
}

.confirm-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.confirm-heading h2 {
  font-size: 28px;
  font-weight: 400;
}

.confirm-message {
  font-size: 16px;
  color: #777;
  margin-bottom: 24px;
  overflow-wrap: anywhere;
}

.confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

</style>