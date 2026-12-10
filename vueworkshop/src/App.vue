<template>
  <v-app>
    <router-view/>

    <AppNotification/>
    <AppConfirmDialog/>
  </v-app>
</template>

<script>
import AppNotification from './components/AppNotification.vue';
import AppConfirmDialog from './components/AppConfirmDialog.vue';

export default {
  name: 'App',

  components: {
    AppNotification,
    AppConfirmDialog
  },

  data: () => ({
    //
  }),
};
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Sarabun:wght@400;500;600&display=swap');

.v-application {
  font-family: 'Patrick Hand', 'Sarabun', sans-serif !important;
  background-color: #faf9f6 !important;
  color: #252525;
}

.v-application .v-btn {
  text-transform: none;
  letter-spacing: 0.5px;
}

.v-application .v-card {
  box-shadow: none;
}
</style>