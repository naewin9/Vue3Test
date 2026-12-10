<template>
  <v-container class="orders-page">

    <div class="page-label">
      <span>03</span>
      <span>✧ Orders</span>
    </div>

    <!-- Introduction -->
    <div class="orders-intro">
      <h1>Purchased Objects.</h1>
      <p>Every little thing, beautifully recorded.</p>
      <div class="intro-line"></div>
    </div>

    <!-- Order Toolbar -->
    <div class="orders-toolbar">

      <span class="order-count">
        All Orders ({{ orders.length }})
      </span>

      <v-btn outlined color="black" to="/product">
        <v-icon left small>mdi-arrow-left</v-icon>
        Back to Products
      </v-btn>

    </div>

    <!-- Empty Orders -->
    <div v-if="orders.length === 0" class="empty-orders">
      <v-icon size="64" color="#999">
        mdi-receipt-text-outline
      </v-icon>

      <p>No orders found.</p>
    </div>

    <!-- Order Collection -->
    <div
      v-for="(order, index) in orders"
      :key="order._id"
      class="order-card"
    >

      <!-- Order Header -->
      <div class="order-header">

        <div class="order-image">

          <img
            v-if="order.items.length && order.items[0].image"
            :src="'http://localhost:3001' + order.items[0].image"
            :alt="order.items[0].productId"
            class="order-photo"
          />

          <v-icon v-else size="48" color="#999">
            mdi-receipt-text-outline
          </v-icon>

        </div>

        <div class="order-info">

          <div class="order-label">
            ORDER {{ String(index + 1).padStart(3, '0') }}
          </div>

          <h2 class="order-id">
            {{ order.orderId }}
          </h2>

          <div class="order-buyer">
            Buyer: {{ order.buyer }}
          </div>

        </div>

        <div class="order-amount">
          <span>Total Amount</span>

          <h2>
            ฿{{ order.totalAmount.toLocaleString() }}
          </h2>
        </div>

      </div>

      <!-- Order Details -->
      <div class="order-details">

        <v-simple-table>

          <template v-slot:default>

            <thead>
              <tr>
                <th>Product Code</th>
                <th>Product Name</th>
                <th class="text-center">Quantity</th>
                <th class="text-right">Total Price</th>
              </tr>
            </thead>
          <tbody>
            <tr
              v-for="(item, itemIndex) in order.items"
              :key="itemIndex"
            >

              <td>
                <v-icon small color="#999" class="mr-2">
                  mdi-package-variant-closed
                </v-icon>

                {{ item.productId }}
              </td>

              <td>{{ item.productName }}</td>

              <td class="text-center">
                {{ item.quantity }}
              </td>

              <td class="text-right">
                ฿{{ item.totalPrice.toLocaleString() }}
              </td>

            </tr>
          </tbody>

          </template>

        </v-simple-table>

      </div>

      <!-- Order Summary -->
      <div class="order-summary">

        <span>
          Total Items: {{ getTotalItems(order) }}
        </span>

        <span class="summary-price">
          ฿{{ order.totalAmount.toLocaleString() }}
        </span>

      </div>

    </div>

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
  name: 'OrderView',

  data() {
    return {
      orders: []
    };
  },

  mounted() {
    this.getOrders();
  },

  methods: {

    // คำนวณจำนวนสินค้าทั้งหมด
    getTotalItems(order) {
      return order.items.reduce(
        (total, item) => total + item.quantity, 0
      );
    },

    // ดึงข้อมูลคำสั่งซื้อ
    async getOrders() {
      const token = localStorage.getItem('token');

      try {
        const response = await axios.get(
          'http://localhost:3001/orders',
          {
            headers: {
              Authorization: 'Bearer ' + token
            }
          }
        );

        this.orders = response.data.orders;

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
            title: 'Unable to load orders.',
            message: 'ไม่สามารถดึงข้อมูลคำสั่งซื้อได้'
          });

        }

        console.log(error);
      }
    }

  }
};
</script>

<style scoped>

.orders-page {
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

/* Introduction */

.orders-intro {
  text-align: center;
  padding: 48px 0;
}

.orders-intro h1 {
  font-size: 56px;
  line-height: 1.2;
  font-weight: 400;
  margin-bottom: 12px;
}

.orders-intro p {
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

/* Order Toolbar */

.orders-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}

.order-count {
  font-size: 17px;
  color: #777;
}

/* Order Collection */

.order-card {
  background-color: #fff;
  border: 1px solid #d6d3cd;
  margin-bottom: 24px;
}

.order-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  border-bottom: 1px solid #d6d3cd;
}

.order-image {
  flex-shrink: 0;
  width: 100px;
  height: 100px;
  background-color: #eeede8;
  border: 1px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.order-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.order-info {
  flex: 1;
  min-width: 0;
}

.order-label {
  font-size: 13px;
  letter-spacing: 1.5px;
  color: #777;
  margin-bottom: 8px;
}

.order-id {
  font-size: 26px;
  font-weight: 400;
  margin-bottom: 8px;
  overflow-wrap: anywhere;
}

.order-buyer {
  font-size: 14px;
  color: #777;
  overflow-wrap: anywhere;
}

.order-amount {
  text-align: right;
  flex-shrink: 0;
}

.order-amount span {
  font-size: 14px;
  color: #777;
}

.order-amount h2 {
  font-size: 34px;
  font-weight: 400;
  margin-top: 6px;
}

/* Order Details */

.order-details {
  padding: 12px 24px;
}

.order-details th {
  font-size: 15px !important;
  font-weight: 400 !important;
  color: #777 !important;
}

.order-details td {
  font-size: 16px !important;
  color: #252525;
}

/* Order Summary */

.order-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #d6d3cd;
  background-color: #f5f4f0;
  font-size: 15px;
  color: #777;
}

.summary-price {
  font-size: 24px;
  color: #252525;
}

/* Empty Orders */

.empty-orders {
  text-align: center;
  padding: 70px 0;
  color: #777;
}

.empty-orders p {
  font-size: 22px;
  margin-top: 16px;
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

@media (max-width: 600px) {

  .orders-page {
    padding: 24px 16px;
  }

  .orders-intro {
    padding: 32px 0;
  }

  .orders-intro h1 {
    font-size: 40px;
  }

  .order-header {
    flex-wrap: wrap;
    padding: 16px;
    gap: 14px;
  }

  .order-image {
    width: 70px;
    height: 70px;
  }

  .order-id {
    font-size: 20px;
  }

  .order-amount {
    width: 100%;
    text-align: right;
  }

  .order-amount h2 {
    font-size: 28px;
  }

  .order-details {
    padding: 8px 12px;
  }

  .order-summary {
    padding: 12px 16px;
  }

  .page-footer {
    font-size: 11px;
  }

}

</style>