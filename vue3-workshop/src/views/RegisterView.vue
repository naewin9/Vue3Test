    <template>
    <v-container class="register-page">

        <div class="page-label">
        <span>WORKSHOP</span>
        <span>✧ Register</span>
        </div>

        <div class="register-intro">
        <div class="intro-label">CREATE YOUR ACCOUNT</div>
        <h1>Welcome</h1>
        <div class="intro-line"></div>
        </div>

        <div class="register-wrapper">
        <v-card variant="outlined" class="register-card">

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
                variant="outlined"
                color="black"
            ></v-text-field>

            <v-text-field
                v-model="password"
                label="Password"
                prepend-inner-icon="mdi-lock-outline"
                type="password"
                variant="outlined"
                color="black"
            ></v-text-field>

            <v-text-field
                v-model="confirmPassword"
                label="Confirm Password"
                prepend-inner-icon="mdi-lock-outline"
                type="password"
                variant="outlined"
                color="black"
            ></v-text-field>

            <!-- About Me -->
            <div class="section-label">ABOUT ME</div>

            <v-row>
                <v-col cols="12" sm="6">
                <v-text-field
                    v-model="firstName"
                    label="First Name"
                    variant="outlined"
                    color="black"
                ></v-text-field>
                </v-col>

                <v-col cols="12" sm="6">
                <v-text-field
                    v-model="lastName"
                    label="Last Name"
                    variant="outlined"
                    color="black"
                ></v-text-field>
                </v-col>
            </v-row>

            <v-row>
                <v-col cols="12" sm="6">
                <v-text-field
                    v-model="nickname"
                    label="Nickname"
                    variant="outlined"
                    color="black"
                ></v-text-field>
                </v-col>

                <v-col cols="12" sm="6">
                <v-text-field
                    v-model="age"
                    label="Age"
                    type="number"
                    min="1"
                    variant="outlined"
                    color="black"
                ></v-text-field>
                </v-col>
            </v-row>

            <v-select
                v-model="gender"
                :items="genderOptions"
                label="Gender"
                variant="outlined"
                color="black"
            ></v-select>

            <!-- My Education -->
            <div class="section-label">MY EDUCATION</div>

            <v-text-field
                v-model="university"
                label="University"
                prepend-inner-icon="mdi-school-outline"
                variant="outlined"
                color="black"
            ></v-text-field>

            <v-text-field
                v-model="major"
                label="Major"
                prepend-inner-icon="mdi-book-open-outline"
                variant="outlined"
                color="black"
            ></v-text-field>

            <v-btn
                variant="outlined"
                block
                size="large"
                color="black"
                type="submit"
                class="register-btn"
            >
                Register
                <v-icon end size="small">mdi-arrow-right</v-icon>
            </v-btn>

            </v-form>

            <div class="card-footer">
            Already have an account?
            <router-link to="/login" class="login-link">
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


    <script setup>
    import { ref } from 'vue'
    import { useNotificationStore } from '@/stores/notification'
    const notificationStore = useNotificationStore()
    const username = ref('')
    const password = ref('')
    const confirmPassword = ref('')
    const firstName = ref('')
    const lastName = ref('')
    const nickname = ref('')
    const age = ref('')
    const gender = ref('')
    const university = ref('')
    const major = ref('')

    const genderOptions = ['Male', 'Female', 'Other']

    function register() {
    if (
        !username.value.trim() ||
        !password.value.trim() ||
        !confirmPassword.value ||
        !firstName.value.trim() ||
        !lastName.value.trim() ||
        !nickname.value.trim() ||
        !university.value.trim() ||
        !major.value.trim()
    ) {
        notificationStore.showNotification({
        type: 'error',
        title: 'Missing information.',
        message: 'กรุณากรอกข้อมูลให้ครบ'
        })
        return
    }

    if (password.value !== confirmPassword.value) {
        notificationStore.showNotification({
            type: 'error',
            title: 'Password mismatch.',
            message: 'รหัสผ่านไม่ตรงกัน'
        })
        return
    }

    if (
        age.value !== '' &&
        (!Number.isInteger(Number(age.value)) || Number(age.value) < 1)
    ) {
        notificationStore.showNotification({
            type: 'error',
            title: 'Invalid age.',
            message: 'กรุณากรอกอายุให้ถูกต้อง'
        })
        return
    }

    notificationStore.showNotification({
        type: 'success',
        title: 'Registration successful.',
        message: 'ข้อมูลถูกต้อง'
    })
    }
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

    /* Card */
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