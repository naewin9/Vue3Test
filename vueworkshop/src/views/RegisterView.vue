<template>
  <v-container class="register-page">

    <div class="page-label">
      <span>WORKSHOP</span>
      <span>✧ Register</span>
    </div>

    <div class="register-intro">
      <div class="intro-label">
        CREATE YOUR ACCOUNT
      </div>

      <h1>Welcome</h1>

      <div class="intro-line"></div>
    </div>

    <div class="register-wrapper">

      <v-card outlined class="register-card">

        <div class="register-heading">
          <h2>Sign up.</h2>
          <p>Create your account</p>
        </div>

        <v-form @submit.prevent="register">

          <!-- Account -->
          <div class="section-label">ACCOUNT</div>

          <v-text-field
            v-model="username"
            label="Username"
            prepend-inner-icon="mdi-account-outline"
            outlined
            color="black"
          ></v-text-field>

          <v-text-field
            v-model="password"
            label="Password"
            prepend-inner-icon="mdi-lock-outline"
            type="password"
            outlined
            color="black"
          ></v-text-field>

          <v-text-field
            v-model="confirmPassword"
            label="Confirm Password"
            prepend-inner-icon="mdi-lock-outline"
            type="password"
            outlined
            color="black"
          ></v-text-field>

          <!-- About Me -->
          <div class="section-label">ABOUT ME</div>

          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="firstName"
                label="First Name"
                outlined
                color="black"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="lastName"
                label="Last Name"
                outlined
                color="black"
              ></v-text-field>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="nickname"
                label="Nickname"
                outlined
                color="black"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="age"
                label="Age"
                type="number"
                min="1"
                outlined
                color="black"
              ></v-text-field>
            </v-col>
          </v-row>

          <v-select
            v-model="gender"
            :items="genderOptions"
            label="Gender"
            outlined
            color="black"
          ></v-select>

          <!-- My Education -->
          <div class="section-label">MY EDUCATION</div>

          <v-text-field
            v-model="university"
            label="University"
            prepend-inner-icon="mdi-school-outline"
            outlined
            color="black"
          ></v-text-field>

          <v-text-field
            v-model="major"
            label="Major"
            prepend-inner-icon="mdi-book-open-outline"
            outlined
            color="black"
          ></v-text-field>

          <v-btn
            outlined
            block
            large
            color="black"
            type="submit"
            class="register-btn"
            :loading="registering"
            :disabled="registering"
          >
            Register
            <v-icon right small>mdi-arrow-right</v-icon>
          </v-btn>

        </v-form>

        <div class="card-footer">
          Already have an account?
          <router-link to="/shop-login" class="login-link">
            Login
          </router-link>
        </div>

      </v-card>

    </div>

    <div class="page-footer">
      <span>VUE.JS WORKSHOP</span>
    </div>

  </v-container>
</template>

<script>
import axios from 'axios';
import { EventBus } from '@/EventBus';

export default {
  name: 'RegisterView',

  data() {
    return {
      username: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      nickname: '',
      university: '',
      major: '',
      gender: '',
      age: '',
      genderOptions: ['Male', 'Female', 'Other'],
      registering: false
    };
  },

  methods: {
    async register() {

      if (this.registering) {
        return;
      }

      if (
        !this.username.trim() ||
        !this.password.trim() ||
        !this.confirmPassword ||
        !this.firstName.trim() ||
        !this.lastName.trim() ||
        !this.nickname.trim() ||
        !this.university.trim() ||
        !this.major.trim()
      ) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Missing information.',
          message: 'กรุณากรอกข้อมูลให้ครบ'
        });
        return;
      }

      if (this.password !== this.confirmPassword) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Password mismatch.',
          message: 'รหัสผ่านไม่ตรงกัน'
        });
        return;
      }

      if (
        this.age !== '' &&
        (
          !Number.isInteger(Number(this.age)) ||
          Number(this.age) < 1
        )
      ) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Invalid age.',
          message: 'กรุณากรอกอายุให้ถูกต้อง'
        });
        return;
      }

      this.registering = true;

      try {
        const response = await axios.post(
          'http://localhost:3001/auth/register',
          {
            username: this.username.trim(),
            password: this.password,
            firstName: this.firstName.trim(),
            lastName: this.lastName.trim(),
            nickname: this.nickname.trim(),
            university: this.university.trim(),
            major: this.major.trim(),
            gender: this.gender,
            age: this.age === '' ? undefined : Number(this.age)
          }
        );

        EventBus.$emit('notify', {
          type: 'success',
          title: 'Account created.',
          message: response.data.message
        });

        this.$router.replace('/shop-login');

      } catch (error) {

        EventBus.$emit('notify', {
          type: 'error',
          title: 'Register failed.',
          message: error.response
            ? error.response.data.message
            : 'Register ไม่สำเร็จ'
        });

        console.log(error);

      } finally {
        this.registering = false;
      }
    }
  }
};
</script>

<style scoped>

.register-page {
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

.register-intro {
  text-align: center;
  padding: 48px 0 32px;
}

.intro-label {
  font-size: 14px;
  letter-spacing: 2px;
  color: #777;
  margin-bottom: 12px;
}

.register-intro h1 {
  font-size: 56px;
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 20px;
}

.intro-line {
  width: 60px;
  height: 1px;
  background-color: #999;
  margin: auto;
}

/* Register Card */

.register-wrapper {
  display: flex;
  justify-content: center;
  padding: 12px 0 48px;
  flex: 1;
  align-items: flex-start;
}

.register-card {
  width: 100%;
  max-width: 480px;
  padding: 32px;
  background-color: #fff;
  border: 1px solid #999;
  border-radius: 6px;
  color: #252525;
}

.register-heading {
  text-align: center;
  margin-bottom: 28px;
}

.register-heading h2 {
  font-size: 34px;
  font-weight: 400;
  margin-bottom: 6px;
}

.register-heading p {
  font-size: 16px;
  color: #777;
}

/* Section */

.section-label {
  font-size: 14px;
  letter-spacing: 1.5px;
  color: #777;
  border-bottom: 1px dashed #ccc;
  padding-bottom: 10px;
  margin-bottom: 24px;
  margin-top: 8px;
}

/* Register Button */

.register-btn {
  font-size: 18px;
  border-color: #999;
}

.register-btn:hover {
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

.login-link {
  color: #252525 !important;
  text-decoration: underline;
  margin-left: 5px;
  font-weight: 600;
}

.login-link:hover {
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

  .register-page {
    padding: 24px 16px;
  }

  .register-intro {
    padding: 32px 0;
  }

  .register-intro h1 {
    font-size: 42px;
  }

  .register-card {
    padding: 24px;
  }

  .page-footer {
    font-size: 11px;
  }

}

</style>