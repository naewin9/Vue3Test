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
        outlined
        color="black"
        to="/product"
      >
        <v-icon left small>mdi-arrow-left</v-icon>
        Continue Shopping
      </v-btn>
    </div>

    <!-- Empty Cart -->
    <div v-if="cart.length === 0" class="empty-cart">
      <p>Your cart is empty.</p>

      <v-btn
        outlined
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
              :src="'http://localhost:3001' + item.image"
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
                  small
                  :disabled="ordering"
                  @click="decreaseQuantity(item)"
                >
                  <v-icon small>mdi-minus</v-icon>
                </v-btn>

                <span class="quantity-number">
                  {{ item.quantity }}
                </span>

                <v-btn
                  icon
                  small
                  :disabled="ordering"
                  @click="increaseQuantity(item)"
                >
                  <v-icon small>mdi-plus</v-icon>
                </v-btn>

              </div>

              <v-btn
                text
                color="black"
                class="remove-btn"
                :disabled="ordering"
                @click="removeItem(item)"
              >
                <v-icon left small>mdi-delete-outline</v-icon>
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
            outlined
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
            dark
            depressed
            block
            :disabled="cart.length === 0 || ordering"
            :loading="ordering"
            @click="checkout"
          >
            <v-icon left small>mdi-cart-check</v-icon>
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

<script>
import axios from 'axios';
import { EventBus } from '@/EventBus';

export default {
  name: 'CartView',

  data() {
    return {
      cart: JSON.parse(localStorage.getItem('cart') || '[]'),
      ordering: false
    };
  },

  computed: {
    grandTotal() {
      return this.cart.reduce(
        (total, item) => total + (item.price * item.quantity), 0
      );
    },

    itemCount() {
      return this.cart.reduce(
        (total, item) => total + item.quantity, 0
      );
    }
  },

  methods: {

    // บันทึกตะกร้าสินค้า
    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.cart));

      EventBus.$emit('cartUpdated');
    },

    // เพิ่มจำนวนสินค้า
    increaseQuantity(item) {

      if (item.quantity >= item.stock) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Not enough stock.',
          message: 'สินค้าในสต็อกไม่เพียงพอ'
        });
        return;
      }

      item.quantity++;

      this.saveCart();
    },

    // ลดจำนวนสินค้า
    decreaseQuantity(item) {

      if (item.quantity > 1) {
        item.quantity--;

        this.saveCart();
      }
    },

    // นำสินค้าออกจากตะกร้า
    removeItem(item) {

      this.cart = this.cart.filter(
        product => product._id !== item._id
      );

      this.saveCart();
    },

    // เปิด Dialog ยืนยันการสั่งซื้อ
    checkout() {

      if (this.cart.length === 0 || this.ordering) {
        return;
      }

      EventBus.$emit('confirm', {
        title: 'Confirm your order.',
        message: 'คุณต้องการยืนยันการสั่งซื้อสินค้าหรือไม่?',
        icon: 'mdi-shopping-outline',
        confirmText: 'Confirm Order',
        danger: false,

        onConfirm: () => {
          this.confirmCheckout();
        }
      });
    },

    // สั่งซื้อสินค้าหลังจากกดยืนยัน
    async confirmCheckout() {

      if (this.cart.length === 0 || this.ordering) {
        return;
      }

      const token = localStorage.getItem('token');

      if (!token) {

        EventBus.$emit('notify', {
          type: 'error',
          title: 'Login required.',
          message: 'กรุณาเข้าสู่ระบบ'
        });

        this.$router.replace('/shop-login');

        return;
      }

      this.ordering = true;

      try {

        const response = await axios.post(
          'http://localhost:3001/orders',
          {
            orderId: 'ORD' + Date.now(),

            items: this.cart.map(item => ({
              productId: item.productCode,
              quantity: item.quantity
            }))
          },
          {
            headers: {
              Authorization: 'Bearer ' + token
            }
          }
        );

        this.cart = [];

        this.saveCart();

        EventBus.$emit('notify', {
          type: 'success',
          title: 'Order placed.',
          message: response.data.message
        });

      } catch (error) {

        if (error.response && error.response.status === 401) {

          localStorage.removeItem('token');
          localStorage.removeItem('shopUser');

          EventBus.$emit('notify', {
            type: 'error',
            title: 'Session expired.',
            message: 'กรุณาเข้าสู่ระบบใหม่'
          });

          this.$router.replace('/shop-login');

        } else {

          EventBus.$emit('notify', {
            type: 'error',
            title: 'Order failed.',
            message: error.response
              ? error.response.data.message
              : 'ไม่สามารถสั่งซื้อสินค้าได้'
          });

        }

        console.log(error);

      } finally {
        this.ordering = false;
      }
    }

  }
};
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