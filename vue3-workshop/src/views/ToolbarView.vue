<template>
  <div>
    <v-app-bar color="white" flat class="toolbar">

      <v-toolbar-title class="logo">
        {{ pageTitle }}
      </v-toolbar-title>

      <v-spacer></v-spacer>

      <v-btn color="black" icon to="/" class="mr-2">
        <v-icon>mdi-home-outline</v-icon>
      </v-btn>

      <v-btn color="black" icon to="/cart" class="mr-2">
        <v-badge
        :content="cartCount"
        :model-value="cartCount > 0"
        color="black"
        >
        <v-icon>mdi-cart-outline</v-icon>
        </v-badge>
      </v-btn>

      <v-btn
        color="black"
        icon
        class="mr-2"
        @click="logoutDialog = true"
      >
        <v-icon>mdi-logout</v-icon>
      </v-btn>

    <v-menu location="bottom">
        <template v-slot:activator="{ props }">
        <v-btn icon v-bind="props">
            <v-icon color="black">mdi-menu</v-icon>
        </v-btn>
        </template>

        <v-list class="workshop-menu">

          <v-list-item to="/aboutme">
            <v-list-item-title>Workshop 01</v-list-item-title>
          </v-list-item>

          <v-list-item to="/grade">
            <v-list-item-title>Workshop 02</v-list-item-title>
          </v-list-item>

          <v-list-item to="/product">
            <v-list-item-title>Workshop 03</v-list-item-title>
          </v-list-item>

        </v-list>
      </v-menu>

    </v-app-bar>

    <v-dialog v-model="logoutDialog" max-width="400">

      <v-card variant="outlined" class="logout-card">

        <v-card-title>
          Logout?
        </v-card-title>

        <v-card-text>
          Are you sure you want to log out?
        </v-card-text>

        <v-card-actions>

          <v-spacer></v-spacer>

          <v-btn variant="outlined" @click="logoutDialog = false">
            Cancel
          </v-btn>

          <v-btn variant="outlined" color="black" @click="logout">
            Logout
          </v-btn>

        </v-card-actions>

      </v-card>

    </v-dialog>

    <v-main>
      <router-view/>
    </v-main>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const logoutDialog = ref(false)
const cartCount = ref(0)

const pageTitle = computed(() => {
  if (route.path === '/aboutme') {
    return 'ABOUT ME PAGE'
  } else if (route.path === '/grade') {
    return 'GRADE PAGE'
  } else if (route.path === '/product') {
    return 'PRODUCT PAGE'
  } else if (route.path === '/cart') {
    return 'SHOPPING CART'
  } else if (route.path === '/orders') {
    return 'ORDER MANAGEMENT'
  } else {
    return 'WORKSHOP'
  }
})

function updateCartCount() {
  const cart = JSON.parse(
    localStorage.getItem('cart') || '[]'
  )

  cartCount.value = cart.reduce((total, item) => {
    return total + item.quantity
  }, 0)
}

onMounted(() => {
  updateCartCount()
})

function logout() {
  logoutDialog.value = false

  localStorage.removeItem('token')
  localStorage.removeItem('shopUser')
  localStorage.removeItem('cart')

  cartCount.value = 0

  router.replace('/login')
}
</script>

<style scoped>
.toolbar {
  border-bottom: 1px solid #333 !important;
}

.logo {
  font-size: 28px;
  font-weight: 400;
  letter-spacing: 1px;
}

.v-btn {
  text-transform: none;
  font-size: 16px;
}

.workshop-menu {
  border: 1px solid #b5b5b5;
  border-radius: 8px;
  padding: 8px;
  min-width: 200px;
}

.workshop-menu .v-list-item {
  border: 1px solid #999;
  border-radius: 5px;
  margin-bottom: 6px;
}

.workshop-menu .v-list-item:last-child {
  margin-bottom: 0;
}

.logout-card {
  padding: 12px;
  border: 1px solid #999;
  border-radius: 6px;
}
</style>