<template>
  <v-dialog v-model="show" max-width="420" persistent>

    <v-card variant="outlined" class="confirm-card">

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

        <v-btn variant="outlined" color="black" @click="cancel"> Cancel </v-btn>

        <v-btn variant="outlined" :color="danger ? '#b45b5b' : 'black'" @click="confirm">
          {{ confirmText }}
        </v-btn>

      </div>

    </v-card>

  </v-dialog>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useConfirmStore } from '@/stores/confirm'

const confirmStore = useConfirmStore()

const { show, title, message, icon, confirmText, danger } = storeToRefs(confirmStore)

const { cancel, confirm } = confirmStore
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