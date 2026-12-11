import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])

  function addOrder(order) {
    orders.value.unshift(order)
  }

  return { orders, addOrder }
})