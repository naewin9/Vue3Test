<template>
  <v-container class="login-page">

    <div class="page-label">
      <span>WORKSHOP</span>
      <span>✧ Login</span>
    </div>

    <!-- Introduction -->
    <div class="login-intro">
      <div class="intro-label">
        PLEASE SIGN IN
      </div>

      <h1>Welcome</h1>

      <div class="intro-line"></div>
    </div>

    <!-- Login Card -->
    <div class="login-wrapper">

      <v-card outlined class="login-card">

        <div class="login-heading">

          <h2>Sign in.</h2>

          <p>Enter your account</p>

        </div>

        <v-form @submit.prevent="login">

          <v-text-field
            v-model="username"
            label="Username"
            placeholder="Enter your username"
            prepend-inner-icon="mdi-account-outline"
            outlined
            color="black"
          ></v-text-field>

          <v-text-field
            v-model="password"
            label="Password"
            placeholder="Enter your password"
            prepend-inner-icon="mdi-lock-outline"
            type="password"
            outlined
            color="black"
          ></v-text-field>

          <v-btn
            outlined
            block
            large
            color="black"
            type="submit"
            class="login-btn"
          >
            Login
            <v-icon right small>mdi-arrow-right</v-icon>
          </v-btn>

        </v-form>

        <div class="card-footer">
          Don't have an account?
          <router-link to="/register" class="register-link">
            Register
          </router-link>
        </div>

      </v-card>

    </div>

    <!-- Footer -->
    <div class="page-footer">
      <span>VUE.JS WORKSHOP</span>
    </div>

  </v-container>
</template>

<script>
import axios from 'axios';
import { EventBus } from '@/EventBus';

export default {
  name: 'ShopLoginView',

  data() {
    return {
      username: '',
      password: ''
    };
  },

  methods: {
    async login() {
      try {
        const response = await axios.post(
          'http://localhost:3001/auth/login',
          {
            username: this.username,
            password: this.password
          }
        );

        localStorage.setItem('token', response.data.token);

        localStorage.setItem(
          'shopUser',
          JSON.stringify(response.data.user)
        );

        EventBus.$emit('notify', {
          type: 'success',
          title: 'Welcome back.',
          message: 'เข้าสู่ระบบสำเร็จ'
        });

        this.$router.replace('/');

      } catch (error) {

        EventBus.$emit('notify', {
          type: 'error',
          title: 'Login failed.',
          message: 'เข้าสู่ระบบไม่สำเร็จ'
        });

        console.log(error);
      }
    }
  }
};
</script>

<style scoped>

.login-page {
  max-width: 1200px;
  min-height: 100vh;
  padding: 40px 24px;
  color: #252525;
  display: flex;
  flex-direction: column;
}

.page-label {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  letter-spacing: 1.5px;
  color: #777;
}

/* Introduction */

.login-intro {
  text-align: center;
  padding: 48px 0 32px;
}

.intro-label {
  font-size: 14px;
  letter-spacing: 2px;
  color: #777;
  margin-bottom: 12px;
}

.login-intro h1 {
  font-size: 56px;
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 12px;
}

.login-intro p {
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

/* Login Card */

.login-wrapper {
  display: flex;
  justify-content: center;
  padding: 12px 0 48px;
  flex: 1;
  align-items: flex-start;
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 32px;
  background-color: #fff;
  border: 1px solid #999;
  border-radius: 6px;
  color: #252525;
}

.login-heading {
  text-align: center;
  margin-bottom: 28px;
}

.login-heading h2 {
  font-size: 34px;
  font-weight: 400;
  margin-top: 12px;
  margin-bottom: 6px;
}

.login-heading p {
  font-size: 16px;
  color: #777;
}

.login-btn {
  font-size: 18px;
  border-color: #999;
}

.login-btn:hover {
  background-color: #eeede8;
}

.card-footer {
  border-top: 1px dashed #ccc;
  margin-top: 28px;
  padding-top: 18px;
  text-align: center;
  color: #777;
  font-size: 14px;
}

.register-link {
  color: #252525 !important;
  text-decoration: underline;
  margin-left: 5px;
  font-weight: 600;
}

.register-link:hover {
  color: #777 !important;
}

/* Footer */

.page-footer {
  border-top: 1px solid #999;
  padding-top: 16px;
  margin-top: 24px;
  font-size: 13px;
  letter-spacing: 1px;
  color: #777;
}

/* Responsive */

@media (max-width: 600px) {

  .login-page {
    padding: 24px 16px;
  }

  .login-intro {
    padding: 32px 0;
  }

  .login-intro h1 {
    font-size: 42px;
  }

  .login-card {
    padding: 24px;
  }

  .page-footer {
    font-size: 11px;
  }

}

</style>