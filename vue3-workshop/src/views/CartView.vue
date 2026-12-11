<template>
  <v-container class="cart-page">

    <div class="page-label">
      <span>03</span>
      <span>✧ Cart</span>
    </div>

    <!-- Cart Introduction -->
    <div class="cart-intro">
      <h1>Selected Objects.</h1>
      <p>Your favorite things, all together.</p>
      <div class="intro-line"></div>
    </div>

    <!-- Top Bar -->
    <div class="cart-toolbar">
      <span class="cart-count">
        Shopping Bag ({{ itemCount }})
      </span>

      <v-btn
        variant="outlined"
        color="black"
        to="/product"
      >
        <v-icon start size="small">mdi-arrow-left</v-icon>
        Continue Shopping
      </v-btn>
    </div>

    <!-- Empty Cart -->
    <div v-if="cart.length === 0" class="empty-cart">
      <p>Your cart is empty.</p>

      <v-btn
        variant="outlined"
        color="black"
        to="/product"
      >
        Back to Product Page
      </v-btn>
    </div>

    <!-- Cart Content -->
    <v-row v-else>

      <!-- Cart Items -->
      <v-col cols="12" md="8">

        <div
          v-for="item in cart"
          :key="item._id"
          class="cart-item-card"
        >

          <!-- Product Image -->
          <div class="item-image">

            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.productName"
              class="item-photo"
            />

            <v-icon v-else size="60" color="#999">
              mdi-package-variant-closed
            </v-icon>

          </div>

          <!-- Product Info -->
          <div class="item-content">

            <div class="item-meta">
              <span>{{ item.productCode }}</span>
              <span>Price: ฿{{ item.price.toLocaleString() }}</span>
            </div>

            <h2 class="item-name">
              {{ item.productName }}
            </h2>

            <p class="item-total">
              Total: ฿{{ (item.price * item.quantity).toLocaleString() }}
            </p>

            <div class="item-actions">

              <div class="quantity-box">

                <v-btn
                  icon
                  size="small"
                  :disabled="ordering"
                  @click="decreaseQuantity(item)"
                >
                  <v-icon size="small">mdi-minus</v-icon>
                </v-btn>

                <span class="quantity-number">
                  {{ item.quantity }}
                </span>

                <v-btn
                  icon
                  size="small"
                  :disabled="ordering"
                  @click="increaseQuantity(item)"
                >
                  <v-icon size="small">mdi-plus</v-icon>
                </v-btn>

              </div>

              <v-btn
                variant="text"
                color="black"
                class="remove-btn"
                :disabled="ordering"
                @click="removeItem(item)"
              >
                <v-icon start size="small">mdi-delete-outline</v-icon>
                Remove
              </v-btn>

            </div>

          </div>

        </div>

      </v-col>

      <!-- Order Summary -->
      <v-col cols="12" md="4">

        <div class="summary-card">

          <div class="summary-label">
            GRAND TOTAL · {{ itemCount }} items
          </div>

          <div class="summary-price">
            ฿{{ grandTotal.toLocaleString() }}
          </div>

          <div class="summary-line"></div>

          <v-btn
            variant="outlined"
            color="black"
            block
            class="mb-3"
            to="/product"
            :disabled="ordering"
          >
            Continue Shopping
          </v-btn>

          <v-btn
            color="black"
            class="text-white"
            variant="flat"
            block
            :disabled="cart.length === 0 || ordering"
            :loading="ordering"
            @click="checkout"
          >
            <v-icon start size="small">mdi-cart-check</v-icon>
            Checkout
          </v-btn>

        </div>

      </v-col>

    </v-row>

    <!-- Footer -->
    <div class="page-footer">
      <span>WORKSHOP 03</span>
    </div>

  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useNotificationStore } from '@/stores/notification'
import { useConfirmStore } from '@/stores/confirm'
const confirmStore = useConfirmStore()
const notificationStore = useNotificationStore()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const cart = computed(() => {
  return cartStore.cart
})

const itemCount = computed(() => {
  return cartStore.cartCount
})

const ordering = ref(false)

const grandTotal = computed(() => {
  return cart.value.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)
})

function increaseQuantity(item) {
  const success = cartStore.addToCart(item)

  if (!success) {
    notificationStore.showNotification({
    type: 'error',
    title: 'Insufficient stock.',
    message: 'สินค้าในสต็อกไม่เพียงพอ'
    })
  }
}

function decreaseQuantity(item) {
  cartStore.decreaseQuantity(item._id)
}

function removeItem(item) {
  cartStore.removeProduct(item._id)
}

function checkout() {
  if (cart.value.length === 0 || ordering.value) {
    return
  }

  confirmStore.openDialog({
    title: 'Confirm your order.',
    message: 'คุณต้องการยืนยันการสั่งซื้อสินค้าหรือไม่?',
    icon: 'mdi-shopping-outline',
    confirmText: 'Confirm Order',
    danger: false,

    onConfirm: () => {
      confirmCheckout()
    }
  })
}

function confirmCheckout() {
  ordering.value = true

  const order = {
    _id: String(Date.now()),
    orderId: 'ORD' + Date.now(),
    buyer: 'Demo User',
    totalAmount: grandTotal.value,

    items: cart.value.map(item => ({
      productId: item.productCode,
      productName: item.productName,
      quantity: item.quantity,
      totalPrice: item.price * item.quantity,
      image: item.image
    }))
  }

  orderStore.addOrder(order)

  cartStore.cart = []

  ordering.value = false

  notificationStore.showNotification({
  type: 'success',
  title: 'Order placed.',
  message: 'สั่งซื้อสินค้าสำเร็จ'
})
}
</script>

<style scoped>
.cart-page {
  max-width: 1200px;
  padding: 40px 24px;
  color: #252525;
}

.page-label {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  letter-spacing: 1.5px;
  color: #777;
}

/* Cart Introduction */

.cart-intro {
  text-align: center;
  padding: 48px 0;
}

.cart-intro h1 {
  font-size: 56px;
  line-height: 1.2;
  font-weight: 400;
  margin-bottom: 12px;
}

.cart-intro p {
  font-size: 18px;
  color: #777;
  margin-bottom: 20px;
}

.intro-line {
  width: 60px;
  height: 1px;
  background-color: #999;
  margin: auto;
}

/* Top Bar */

.cart-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}

.cart-count {
  font-size: 17px;
  color: #777;
}

/* Empty Cart */

.empty-cart {
  text-align: center;
  padding: 70px 0;
}

.empty-cart p {
  font-size: 22px;
  color: #777;
  margin-bottom: 20px;
}

/* Cart Items */

.cart-item-card {
  display: flex;
  gap: 18px;
  border: 1px solid #d6d3cd;
  background-color: #fff;
  padding: 16px;
  margin-bottom: 18px;
}

.item-image {
  flex-shrink: 0;
  width: 130px;
  height: 130px;
  background-color: #eeede8;
  border: 1px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Product Photo */

.item-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.item-content {
  flex: 1;
  min-width: 0;
}

.item-meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: #777;
  font-size: 14px;
  margin-bottom: 8px;
}

.item-name {
  font-size: 28px;
  font-weight: 400;
  line-height: 1.3;
  margin-bottom: 8px;
  overflow-wrap: anywhere;
}

.item-total {
  font-size: 18px;
  color: #252525;
  margin-bottom: 16px;
}

.item-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.quantity-box {
  display: flex;
  align-items: center;
  border: 1px solid #bbb;
  padding: 2px 6px;
}

.quantity-number {
  min-width: 28px;
  text-align: center;
  font-size: 16px;
}

.remove-btn {
  text-transform: none;
}

/* Summary */

.summary-card {
  border: 1px solid #d6d3cd;
  background-color: #fff;
  padding: 24px;
}

.summary-label {
  font-size: 14px;
  letter-spacing: 1px;
  color: #777;
  margin-bottom: 12px;
}

.summary-price {
  font-size: 42px;
  line-height: 1.2;
  margin-bottom: 20px;
}

.summary-line {
  width: 100%;
  height: 1px;
  background-color: #ccc;
  margin-bottom: 20px;
}

/* Footer */

.page-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #999;
  padding-top: 16px;
  margin-top: 48px;
  font-size: 13px;
  letter-spacing: 1px;
  color: #777;
}

/* Responsive */

@media (max-width: 960px) {
  .summary-card {
    margin-top: 8px;
  }
}

@media (max-width: 600px) {
  .cart-page {
    padding: 24px 16px;
  }

  .cart-intro {
    padding: 32px 0;
  }

  .cart-intro h1 {
    font-size: 40px;
  }

  .cart-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .cart-item-card {
    flex-direction: column;
  }

  .item-image {
    width: 100%;
    height: 220px;
  }

  .item-meta {
    flex-direction: column;
  }

  .item-name {
    font-size: 24px;
  }

  .item-actions {
    align-items: flex-start;
    flex-direction: column;
  }

  .summary-price {
    font-size: 34px;
  }

  .page-footer {
    font-size: 11px;
  }
}
</style>