<template>
  <v-app>
    <router-view />

    <AppNotification />
  </v-app>
</template>

<script setup>
import AppNotification from '@/components/AppNotification.vue'
</script>

<style scoped></style>