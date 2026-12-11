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

<style scoped>
</style>