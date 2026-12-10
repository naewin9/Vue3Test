<template>
  <div>
    <h1> {{ name }}</h1>
    <v-btn @click="callmain()">callmain</v-btn>
  </div>
</template>

<script>
import { EventBus } from '@/EventBus'
export default {
    props:['name'],
    methods:{
        callmain() {
            EventBus.$emit('CallAlertMain')
        }
    },
}
</script>

<style>

</style>