import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cart = ref([])

  const cartCount = computed(() => {
    return cart.value.reduce((total, item) => {
      return total + item.quantity
    }, 0)
  })

  function addToCart(product) {
  const item = cart.value.find(item => {
    return item._id === product._id
  })

  if (product.stock <= 0) {
    return false
  }

  if (item) {
    if (item.quantity >= product.stock) {
      return false
    }

    item.quantity++
  } else {
    cart.value.push({
      ...product,
      quantity: 1
    })
  }

  return true
}

function removeProduct(productId) {
  cart.value = cart.value.filter(item => {
    return item._id !== productId
  })
}
function decreaseQuantity(productId) {
  const item = cart.value.find(item => {
    return item._id === productId
  })

  if (item && item.quantity > 1) {
    item.quantity--
  }
}
  return { cart, cartCount, addToCart, removeProduct, decreaseQuantity }
})