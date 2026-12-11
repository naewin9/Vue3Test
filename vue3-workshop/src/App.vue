<template>
  <v-app>
    <router-view />
    <AppNotification />
    <AppConfirmDialog />
  </v-app>
</template>

<script setup>
import AppNotification from '@/components/AppNotification.vue'
import AppConfirmDialog from '@/components/AppConfirmDialog.vue'
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Sarabun:wght@400;500;600&display=swap');

.v-application,
.v-overlay-container {
  font-family: 'Patrick Hand', 'Sarabun', sans-serif !important;
  color: #252525;
}

.v-application {
  background-color: #faf9f6 !important;
}

.v-application .v-btn,
.v-overlay-container .v-btn {
  text-transform: none;
  letter-spacing: 0.5px;
}

.v-application .v-card,
.v-overlay-container .v-card {
  box-shadow: none;
}
</style>