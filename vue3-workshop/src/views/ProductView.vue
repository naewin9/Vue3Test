<template>
  <v-container class="product-page">

    <div class="page-label">
      <span>03</span>
      <span>✧ Products</span>
    </div>

    <!-- Shop Introduction -->
    <div class="shop-intro">
      <h1>Everyday Objects.</h1>
      <p>Simple things, thoughtfully selected.</p>
      <div class="intro-line"></div>
    </div>

    <!-- Product Management -->
    <div class="product-toolbar">

      <span class="product-count">
        All Products ({{ products.length }})
      </span>

      <div v-if="isAdmin" class="management-actions">

        <v-btn
          variant="outlined"
          color="black"
          to="/orders"
        >
          <v-icon start size="small">
            mdi-clipboard-text-outline
          </v-icon>
          Order Management
        </v-btn>

        <v-btn
          variant="outlined"
          color="black"
          @click="openAddDialog"
        >
          <v-icon start size="small">mdi-plus</v-icon>
          Add Product
        </v-btn>

      </div>

    </div>

    <!-- Empty Products -->
    <div v-if="products.length === 0" class="empty-products">
      No products available.
    </div>

    <!-- Product Collection -->
    <v-row>

      <v-col
        v-for="product in products"
        :key="product._id"
        cols="12"
        sm="6"
        md="4"
      >

        <div class="product-card">

          <!-- Product Image -->
          <div class="product-image">

            <img
              v-if="product.image"
              :src="product.image"
              :alt="product.productName"
              class="product-photo"
            />

            <v-icon v-else size="80" color="#999">
              mdi-package-variant-closed
            </v-icon>

          </div>

          <!-- Product Code and Stock -->
          <div class="product-meta">
            <span>{{ product.productCode }}</span>
            <span>Stock: {{ product.stock }}</span>
          </div>

          <!-- Product Information -->
          <h2 class="product-name">
            {{ product.productName }}
          </h2>

          <p class="product-description">
            {{ product.description }}
          </p>

          <div class="product-price">
            ฿{{ product.price.toLocaleString() }}
          </div>

          <!-- Product Actions -->
          <div class="product-actions">

            <v-btn
              variant="outlined"
              color="black"
              class="add-cart-btn"
              :disabled="product.stock === 0"
              @click="addToCart(product)"
            >
              <v-icon start size="small">mdi-cart-plus</v-icon>

              {{ product.stock === 0
                ? 'Out of Stock'
                : 'Add to Cart' }}

            </v-btn>

            <v-btn
              v-if="isAdmin"
              icon
              color="black"
              title="Edit Product"
              @click="openEditDialog(product)"
            >
              <v-icon>mdi-pencil-outline</v-icon>
            </v-btn>

            <v-btn
              v-if="isAdmin"
              icon
              color="black"
              title="Delete Product"
              @click="deleteProduct(product)"
            >
              <v-icon>mdi-delete-outline</v-icon>
            </v-btn>

          </div>

        </div>

      </v-col>

    </v-row>

    <!-- Add / Edit Product Dialog -->
    <v-dialog
      v-model="productDialog"
      max-width="500"
      scrollable
    >

      <v-card variant="outlined" class="product-dialog">

        <v-card-title class="dialog-title">
          {{ editing ? 'Edit Product' : 'Add Product' }}
        </v-card-title>

        <v-card-text>

          <!-- Image Preview -->
          <div class="image-preview">

            <img
              v-if="imagePreview"
              :src="imagePreview"
              alt="Product preview"
              class="preview-photo"
            />

            <div v-else class="preview-placeholder">
              <v-icon size="60" color="#999">
                mdi-image-plus
              </v-icon>
              <span>Product Image</span>
            </div>

          </div>

          <!-- Upload Image -->
          <input
          ref="imageInput"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          style="display: none"
          @change="previewImage"
        />

        <v-btn
          variant="outlined"
          block
          color="black"
          @click="imageInput.click()"
        >
          <v-icon start size="small">mdi-upload</v-icon>
          {{ imagePreview ? 'Change Image' : 'Upload Image' }}
        </v-btn>

        <div class="text-center mt-2 mb-5">
          JPG, PNG, WEBP — Max 5 MB
        </div>

          <v-text-field
            v-model="form.productCode"
            label="Product Code"
            variant="outlined"
            density="compact"
          ></v-text-field>

          <v-text-field
            v-model="form.productName"
            label="Product Name"
            variant="outlined"
            density="compact"
          ></v-text-field>

          <v-textarea
            v-model="form.description"
            label="Description"
            variant="outlined"
            rows="2"
          ></v-textarea>

          <v-text-field
            v-model="form.price"
            label="Price"
            type="number"
            min="0"
            variant="outlined"
            density="compact"
          ></v-text-field>

          <v-text-field
            v-model="form.stock"
            label="Stock"
            type="number"
            min="0"
            variant="outlined"
            density="compact"
          ></v-text-field>

        </v-card-text>

        <v-card-actions>

          <v-spacer></v-spacer>

          <v-btn
            variant="outlined"
            color="black"
            @click="productDialog = false"
          >
            Cancel
          </v-btn>

          <v-btn
            variant="outlined"
            color="black"
            @click="saveProduct"
          >
            <v-icon start size="small">
              mdi-content-save-outline
            </v-icon>
            Save
          </v-btn>

        </v-card-actions>

      </v-card>

    </v-dialog>

    <!-- Footer -->
    <div class="page-footer">
      <span>WORKSHOP 03</span>
    </div>

  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useNotificationStore } from '@/stores/notification'
import { useConfirmStore } from '@/stores/confirm'
const notificationStore = useNotificationStore()
const cartStore = useCartStore()
const confirmStore = useConfirmStore()
const products = ref([
  {
    _id: '1',
    productCode: 'P001',
    productName: 'Gaming Keyboard',
    description: 'Mechanical keyboard',
    price: 1800,
    stock: 30,
    image: ''
  },
  {
    _id: '2',
    productCode: 'P002',
    productName: 'Wireless Mouse',
    description: 'Wireless gaming mouse',
    price: 890,
    stock: 0,
    image: ''
  }
])

const shopUser = ref({
  role: 'admin'
})

const isAdmin = computed(() => {
  return shopUser.value.role === 'admin'
})

const productDialog = ref(false)
const editing = ref(false)
const selectedId = ref(null)

const imageInput = ref(null)
const imageFile = ref(null)
const imagePreview = ref('')
const originalImage = ref('')

const form = ref({
  productCode: '',
  productName: '',
  description: '',
  price: '',
  stock: ''
})
function openAddDialog() {
  editing.value = false
  selectedId.value = null

  imageFile.value = null
  imagePreview.value = ''
  originalImage.value = ''

  form.value = {
    productCode: '',
    productName: '',
    description: '',
    price: '',
    stock: ''
  }

  productDialog.value = true
}
function openEditDialog(product) {
  editing.value = true
  selectedId.value = product._id

  imageFile.value = null
  originalImage.value = product.image || ''
  imagePreview.value = originalImage.value

  form.value = {
    productCode: product.productCode,
    productName: product.productName,
    description: product.description || '',
    price: product.price,
    stock: product.stock
  }

  productDialog.value = true
}
function previewImage(event) {
  const file = event.target.files[0]
  event.target.value = ''

  if (!file) {
    return
  }

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
  ]

    if (!allowedTypes.includes(file.type)) {
    imageFile.value = null
    imagePreview.value = originalImage.value

    notificationStore.showNotification({
        type: 'error',
        title: 'Invalid file type.',
        message: 'รองรับเฉพาะ JPG, PNG และ WEBP'
    })
    return
    }

    if (file.size > 5 * 1024 * 1024) {
    imageFile.value = null
    imagePreview.value = originalImage.value

    notificationStore.showNotification({
        type: 'error',
        title: 'File too large.',
        message: 'ขนาดรูปภาพต้องไม่เกิน 5 MB'
    })
    return
    }

  imageFile.value = file

  const reader = new FileReader()

  reader.onload = (event) => {
    if (imageFile.value === file) {
      imagePreview.value = event.target.result
    }
  }

  reader.readAsDataURL(file)
}
function saveProduct() {
    if (
    !String(form.value.productCode ?? '').trim() ||
    !String(form.value.productName ?? '').trim() ||
    !String(form.value.price ?? '').trim() ||
    !String(form.value.stock ?? '').trim()
    ) {
    notificationStore.showNotification({
    type: 'error',
    title: 'Missing information.',
    message: 'กรุณากรอกข้อมูลให้ครบ'
    })
    return
  }

  const price = Number(form.value.price)
  const stock = Number(form.value.stock)

  if (
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    notificationStore.showNotification({
    type: 'error',
    title: 'Invalid price or stock.',
    message: 'กรุณากรอกราคาและจำนวนสินค้าให้ถูกต้อง'
    })
    return
  }

  const duplicate = products.value.some(product => {
    return product.productCode === form.value.productCode.trim() &&
      product._id !== selectedId.value
  })

  if (duplicate) {
    notificationStore.showNotification({
    type: 'error',
    title: 'Duplicate product code.',
    message: 'รหัสสินค้าซ้ำ'
    })
    return
  }

  const productData = {
    productCode: form.value.productCode.trim(),
    productName: form.value.productName.trim(),
    description: form.value.description,
    price: price,
    stock: stock,
    image: imagePreview.value
  }

  if (editing.value) {
    const index = products.value.findIndex(product => {
      return product._id === selectedId.value
    })

    if (index === -1) {
      notificationStore.showNotification({
        type: 'error',
        title: 'Product not found.',
        message: 'ไม่พบสินค้า'
      })
      return
    }

    products.value[index] = {
      _id: selectedId.value,
      ...productData
    }

  } else {
    products.value.push({
      _id: String(Date.now()),
      ...productData
    })
  }

  productDialog.value = false

  notificationStore.showNotification({
    type: 'success',
    title: 'Product saved.',
    message: 'บันทึกสินค้าสำเร็จ'
  })
}

function deleteProduct(product) {
  confirmStore.openDialog({
    title: 'Delete product.',
    message: 'คุณต้องการลบสินค้า ' + product.productName + ' หรือไม่?',
    icon: 'mdi-delete-outline',
    confirmText: 'Delete',
    danger: true,

    onConfirm: () => {
      confirmDeleteProduct(product)
    }
  })
}
function confirmDeleteProduct(product) {
  products.value = products.value.filter(item => {
    return item._id !== product._id
  })

  cartStore.removeProduct(product._id)

  notificationStore.showNotification({
    type: 'success',
    title: 'Product deleted.',
    message: 'ลบสินค้าสำเร็จ'
  })
}
    function addToCart(product) {
    const success = cartStore.addToCart(product)

    if (!success) {
        notificationStore.showNotification({
            type: 'error',
            title: 'Insufficient stock.',
            message: 'จำนวนสินค้าเกิน Stock'
        })
        return
    }

    notificationStore.showNotification({
        type: 'success',
        title: 'Added to cart.',
        message: 'เพิ่มสินค้าในตะกร้าเรียบร้อย'
    })
    }
</script>

<style scoped>

.product-page {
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

/* Shop Introduction */

.shop-intro {
  text-align: center;
  padding: 48px 0;
}

.shop-intro h1 {
  font-size: 56px;
  line-height: 1.2;
  font-weight: 400;
  margin-bottom: 12px;
}

.shop-intro p {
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

/* Product Toolbar */

.product-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}

.product-count {
  font-size: 17px;
  color: #777;
}

.management-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.management-actions .v-btn {
  font-size: 15px;
  border-color: #999;
}

/* Product Collection */

.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding-bottom: 12px;
}

.product-image {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  background-color: #eeede8;
  border: 1px solid #ccc;
  margin-bottom: 16px;
  overflow: hidden;
}

/* Product Photo */

.product-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: #777;
  font-size: 14px;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.product-name {
  font-size: 26px;
  font-weight: 400;
  line-height: 1.3;
  margin-bottom: 6px;
  overflow-wrap: anywhere;
}

.product-description {
  font-size: 16px;
  color: #777;
  margin-bottom: 12px;
  overflow-wrap: anywhere;
}

.product-price {
  font-size: 26px;
  margin-top: auto;
  margin-bottom: 16px;
}

.product-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.add-cart-btn {
  flex: 1;
  min-width: 0 !important;
  border-color: #999;
  font-size: 15px;
}

.add-cart-btn:hover {
  background-color: #eeede8;
}

.empty-products {
  text-align: center;
  padding: 60px 0;
  color: #777;
  font-size: 22px;
}

/* Product Dialog */

.product-dialog {
  padding: 12px;
  border: 1px solid #999;
  border-radius: 6px;
  background-color: #fff;
}

.dialog-title {
  font-size: 26px !important;
  font-weight: 400;
  margin-bottom: 12px;
}

/* Image Preview */

.image-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 200px;
  background-color: #eeede8;
  border: 1px dashed #999;
  border-radius: 4px;
  margin-bottom: 20px;
  overflow: hidden;
}

.preview-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.preview-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #777;
  font-size: 16px;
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

  .product-page {
    padding: 24px 16px;
  }

  .shop-intro {
    padding: 32px 0;
  }

  .shop-intro h1 {
    font-size: 40px;
  }

  .product-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .management-actions {
    width: 100%;
  }

  .management-actions .v-btn {
    flex: 1;
    font-size: 13px;
  }

  .product-name {
    font-size: 24px;
  }

  .image-preview {
    height: 160px;
  }

  .page-footer {
    font-size: 11px;
  }

}

</style>