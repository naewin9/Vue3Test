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
          outlined
          color="black"
          to="/orders"
        >
          <v-icon left small>
            mdi-clipboard-text-outline
          </v-icon>
          Order Management
        </v-btn>

        <v-btn
          outlined
          color="black"
          @click="openAddDialog"
        >
          <v-icon left small>mdi-plus</v-icon>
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
              :src="'http://localhost:3001' + product.image"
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
              outlined
              color="black"
              class="add-cart-btn"
              :disabled="product.stock === 0"
              @click="addToCart(product)"
            >
              <v-icon left small>mdi-cart-plus</v-icon>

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

      <v-card outlined class="product-dialog">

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
          @change="imageFile = $event.target.files[0]; previewImage(imageFile); $event.target.value = ''"
        />

        <v-btn
          outlined
          block
          color="black"
          @click="$refs.imageInput.click()"
        >
          <v-icon left small>mdi-upload</v-icon>
          {{ imagePreview ? 'Change Image' : 'Upload Image' }}
        </v-btn>

        <div class="text-center mt-2 mb-5">
          JPG, PNG, WEBP — Max 5 MB
        </div>

          <v-text-field
            v-model="form.productCode"
            label="Product Code"
            outlined
            dense
          ></v-text-field>

          <v-text-field
            v-model="form.productName"
            label="Product Name"
            outlined
            dense
          ></v-text-field>

          <v-textarea
            v-model="form.description"
            label="Description"
            outlined
            rows="2"
          ></v-textarea>

          <v-text-field
            v-model="form.price"
            label="Price"
            type="number"
            min="0"
            outlined
            dense
          ></v-text-field>

          <v-text-field
            v-model="form.stock"
            label="Stock"
            type="number"
            min="0"
            outlined
            dense
          ></v-text-field>

        </v-card-text>

        <v-card-actions>

          <v-spacer></v-spacer>

          <v-btn
            outlined
            color="black"
            @click="productDialog = false"
          >
            Cancel
          </v-btn>

          <v-btn
            outlined
            color="black"
            @click="saveProduct"
          >
            <v-icon left small>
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

<script>
import axios from 'axios';
import { EventBus } from '@/EventBus';

export default {
  name: 'ProductView',

  data() {
    return {
      products: [],
      cart: JSON.parse(localStorage.getItem('cart') || '[]'),
      shopUser: JSON.parse(localStorage.getItem('shopUser') || '{}'),
      productDialog: false,
      editing: false,
      selectedId: null,

      imageFile: null,
      imagePreview: '',
      originalImage: '',

      form: {
        productCode: '',
        productName: '',
        description: '',
        price: '',
        stock: ''
      }
    };
  },

  computed: {
    isAdmin() {
      return this.shopUser.role === 'admin';
    }
  },

  mounted() {
    this.getProducts();
  },

  methods: {

    // ดึงข้อมูลสินค้า
    async getProducts() {
      try {
        const response = await axios.get(
          'http://localhost:3001/products'
        );

        this.products = response.data.products;

      } catch (error) {
        console.log(error);
      }
    },

    // เพิ่มสินค้าเข้าตะกร้า
    addToCart(product) {
      const item = this.cart.find(
        item => item._id === product._id
      );

      if (item) {

        if (item.quantity >= product.stock) {
          EventBus.$emit('notify', {
            type: 'error',
            title: 'Not enough stock.',
            message: 'สินค้าในสต็อกไม่เพียงพอ'
          });
          return;
        }

        item.quantity++;

      } else {
        this.cart.push({
          ...product,
          quantity: 1
        });
      }

      localStorage.setItem(
        'cart',
        JSON.stringify(this.cart)
      );

      EventBus.$emit('cartUpdated');

      EventBus.$emit('notify', {
        type: 'success',
        title: 'Added to your cart.',
        message: 'เพิ่มสินค้าเข้าตะกร้าสำเร็จ'
      });
    },

    // แสดงตัวอย่างรูปภาพ
    previewImage(file) {

      if (!file) {
        this.imagePreview = this.originalImage;
        return;
      }

      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp'
      ];

      if (!allowedTypes.includes(file.type)) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Invalid image.',
          message: 'รองรับเฉพาะ JPG, PNG และ WEBP'
        });

        this.imageFile = null;
        this.imagePreview = this.originalImage;
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Image too large.',
          message: 'ขนาดรูปภาพต้องไม่เกิน 5 MB'
        });

        this.imageFile = null;
        this.imagePreview = this.originalImage;
        return;
      }

      const reader = new FileReader();

      reader.onload = (event) => {
        if (this.imageFile === file) {
          this.imagePreview = event.target.result;
        }
      };

      reader.readAsDataURL(file);
    },

    // เปิด Dialog เพิ่มสินค้า
    openAddDialog() {
      this.editing = false;
      this.selectedId = null;

      this.imageFile = null;
      this.imagePreview = '';
      this.originalImage = '';

      this.form = {
        productCode: '',
        productName: '',
        description: '',
        price: '',
        stock: ''
      };

      this.productDialog = true;
    },

    // เปิด Dialog แก้ไขสินค้า
    openEditDialog(product) {
      this.editing = true;
      this.selectedId = product._id;

      this.imageFile = null;

      this.originalImage = product.image
        ? 'http://localhost:3001' + product.image
        : '';

      this.imagePreview = this.originalImage;

      this.form = {
        productCode: product.productCode,
        productName: product.productName,
        description: product.description || '',
        price: product.price,
        stock: product.stock
      };

      this.productDialog = true;
    },

    // บันทึกสินค้า
    async saveProduct() {

      if (
        !this.form.productCode.trim() ||
        !this.form.productName.trim() ||
        this.form.price === '' ||
        this.form.stock === ''
      ) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Missing information.',
          message: 'กรุณากรอกข้อมูลให้ครบ'
        });
        return;
      }

      if (
        !Number.isFinite(Number(this.form.price)) ||
        Number(this.form.price) < 0 ||
        !Number.isInteger(Number(this.form.stock)) ||
        Number(this.form.stock) < 0
      ) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Invalid product information.',
          message: 'กรุณากรอกราคาและจำนวนสินค้าให้ถูกต้อง'
        });
        return;
      }

      const token = localStorage.getItem('token');

      const config = {
        headers: {
          Authorization: 'Bearer ' + token
        }
      };

      // เตรียมข้อมูลสินค้าและไฟล์รูปภาพ
      const productData = new FormData();

      productData.append(
        'productCode',
        this.form.productCode.trim()
      );

      productData.append(
        'productName',
        this.form.productName.trim()
      );

      productData.append(
        'description',
        this.form.description
      );

      productData.append(
        'price',
        Number(this.form.price)
      );

      productData.append(
        'stock',
        Number(this.form.stock)
      );

      // ส่งรูปภาพเมื่อมีการเลือกไฟล์
      if (this.imageFile) {
        productData.append('image', this.imageFile);
      }

      try {
        let response;

        if (this.editing) {

          response = await axios.put(
            'http://localhost:3001/products/' + this.selectedId,
            productData,
            config
          );

        } else {

          response = await axios.post(
            'http://localhost:3001/products',
            productData,
            config
          );

        }

        this.productDialog = false;

        this.imageFile = null;
        this.imagePreview = '';
        this.originalImage = '';

        await this.getProducts();

        EventBus.$emit('notify', {
          type: 'success',
          title: this.editing
            ? 'Product updated.'
            : 'Product created.',
          message: response.data.message
        });

      } catch (error) {
        this.handleError(error);
      }
    },

    // เปิด Dialog ยืนยันการลบสินค้า
    deleteProduct(product) {

      EventBus.$emit('confirm', {
        title: 'Delete product.',
        message: 'คุณต้องการลบสินค้า ' + product.productName + ' หรือไม่?',
        icon: 'mdi-delete-outline',
        confirmText: 'Delete',
        danger: true,

        onConfirm: () => {
          this.confirmDeleteProduct(product);
        }
      });

    },

    // ลบสินค้าหลังจากกดยืนยัน
    async confirmDeleteProduct(product) {

      const token = localStorage.getItem('token');

      try {
        const response = await axios.delete(
          'http://localhost:3001/products/' + product._id,
          {
            headers: {
              Authorization: 'Bearer ' + token
            }
          }
        );

        this.cart = this.cart.filter(
          item => item._id !== product._id
        );

        localStorage.setItem(
          'cart',
          JSON.stringify(this.cart)
        );

        EventBus.$emit('cartUpdated');

        await this.getProducts();

        EventBus.$emit('notify', {
          type: 'success',
          title: 'Product deleted.',
          message: response.data.message
        });

      } catch (error) {
        this.handleError(error);
      }
    },

    // จัดการ Error
    handleError(error) {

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
          title: 'Something went wrong.',
          message: error.response
            ? error.response.data.message
            : 'เกิดข้อผิดพลาด'
        });

      }

      console.log(error);
    }

  }
};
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