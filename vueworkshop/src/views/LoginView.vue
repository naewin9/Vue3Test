
<template>
  <div>
    <h1>Hello World</h1>
    <h1>{{ name }}</h1>
    <testprops :name="name" />
    <v-btn color="red" @click="callalert()">alret</v-btn>
    <v-btn color="green" @click="show = !show">
      Click for switch
    </v-btn>

    <div v-if="show">
      <cardimg />
    </div>

    <!--
    <h1 v-for="(item, index) in items" :key="index">
      {{ item.message }}
    </h1>
    -->
    <v-row>
      <v-col cols="3" v-for="(item, index) in items" :key="index">
        <div>
          <v-card width="350">
            <v-img :src="item.imglink"></v-img>
            <v-card-title>
              {{ item.message }}
            </v-card-title>
            <v-card-actions>
              <v-btn color="green" @click="callalertparam()">alert</v-btn>
            </v-card-actions>
          </v-card>
        </div>
      </v-col>
      <v-col cols="12">
        <h1>{{ value1 }}</h1>
        <v-text-field
          name="value1"
          label="กรอกรายละเอียด"
          id="id"
          v-model="value1"
        ></v-text-field>
        <v-btn color="blue" @click="setlocalstorage()">set</v-btn>
        <v-btn color="red" @click="removelocalstorage()">remove</v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { EventBus } from '@/EventBus'
import cardimg from '../components/cardimg.vue'
import testprops from '../components/TestProps.vue'

export default {
  components: {
    cardimg,
    testprops
  },
  data() {
    return {
      value1: '',
      name: 'win',
      show: false,
      items: [
        {message: 'Foo', imglink: 'https://static.wikia.nocookie.net/elegante/images/f/fd/Oogway.jpg/revision/latest?cb=20100217231252'},
        {message: 'Bar', imglink: 'https://static.wikia.nocookie.net/elegante/images/f/fd/Oogway.jpg/revision/latest?cb=20100217231252'},
        {message: 'Bar', imglink: 'https://static.wikia.nocookie.net/elegante/images/f/fd/Oogway.jpg/revision/latest?cb=20100217231252'},
        {message: 'Bar', imglink: 'https://static.wikia.nocookie.net/elegante/images/f/fd/Oogway.jpg/revision/latest?cb=20100217231252'},
        {message: 'Bar', imglink: 'https://static.wikia.nocookie.net/elegante/images/f/fd/Oogway.jpg/revision/latest?cb=20100217231252'},
      ]
    }
  },
  mounted(){
    EventBus.$on ('CallAlertMain',this.callalert)
  },
  beforeDestroy(){
    EventBus.$off ('CallAlertMain',this.callalert)
  },
  methods: {
    callalert() {
      alert('Hello World')
    },
    callalertparam(item) {
      alert(item)
    },
    setlocalstorage() {
     localStorage.setItem('User', this.value1)
     this.$cookies.set('User',this.value1,'60s')
    },
    removelocalstorage() {
     localStorage.removeItem('User')
    }
  }
}
</script>

<style>
</style>
