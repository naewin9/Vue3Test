<template>
  <v-container class="me-page">

    <div class="page-label">
      <span>01</span>
      <span>✧ MYSELF</span>
    </div>

    <!-- Introduction -->
    <v-row align="center" class="intro-section">

      <v-col cols="12" sm="5">
        <div class="polaroid">
          <div class="tape"></div>

          <div class="profile-photo">

            <img
              v-if="profile.profileImage"
              :src="'http://localhost:3001' + profile.profileImage"
              alt="Profile Picture"
              class="profile-image"
            />

            <v-icon v-else size="100" color="#777">
              mdi-account-outline
            </v-icon>

          </div>

        </div>
      </v-col>

      <v-col cols="12" sm="7">
        <div class="intro-label">
          A LITTLE INTRODUCTION
        </div>

        <h1 class="intro-title">
          Hi, I'm {{ profile.nickname || profile.firstName || '-' }}!
        </h1>

        <p class="full-name">
          {{ profile.firstName }} {{ profile.lastName }}
        </p>

        <div class="handwritten-line"></div>
      </v-col>

    </v-row>

    <!-- Edit Profile Button -->
    <div class="profile-actions">
      <v-btn outlined color="black" class="edit-profile-btn" :disabled="!profile._id" @click="openEditDialog">
        <v-icon left small>mdi-pencil-outline</v-icon>
        Edit Profile
      </v-btn>
    </div>

    <!-- Personal Information -->
    <v-row>

      <v-col cols="12" md="6">
        <v-card outlined class="paper-card">

          <div class="note-label"></div>
          <h2>About me.</h2>

          <div class="info-row">
            <span>First name</span>
            <span>{{ profile.firstName || '-' }}</span>
          </div>

          <div class="info-row">
            <span>Last name</span>
            <span>{{ profile.lastName || '-' }}</span>
          </div>

          <div class="info-row">
            <span>Nickname</span>
            <span>{{ profile.nickname || '-' }}</span>
          </div>

        </v-card>
      </v-col>

      <!-- Education -->
      <v-col cols="12" md="6">
        <v-card outlined class="paper-card">

          <div class="note-label"></div>
          <h2>My education.</h2>

          <div class="info-row">
            <span>University</span>
            <span>{{ profile.university || '-' }}</span>
          </div>

          <div class="info-row">
            <span>Major</span>
            <span>{{ profile.major || '-' }}</span>
          </div>

        </v-card>
      </v-col>

    </v-row>

    <!-- Interests -->
    <div class="interests-section">

      <h2>Little things about me ✧</h2>

      <v-row>

        <v-col cols="12" sm="4">
          <div class="interest-card hobby-card">

            <div class="interest-label">
              Hobbies
              <v-icon color="black">
                mdi-gamepad-variant-outline
              </v-icon>
            </div>

            <div>{{ profile.hobby || '-' }}</div>

          </div>
        </v-col>

        <v-col cols="12" sm="4">
          <div class="interest-card">

            <div class="interest-label">
              Likes
              <v-icon color="black">
                mdi-heart-outline
              </v-icon>
            </div>

            <div>{{ profile.likes || '-' }}</div>

          </div>
        </v-col>

        <v-col cols="12" sm="4">
          <div class="interest-card dislike-card">

            <div class="interest-label">
              Dislikes
              <v-icon color="black">
                mdi-thumb-down-outline
              </v-icon>
            </div>

            <div>{{ profile.dislikes || '-' }}</div>

          </div>
        </v-col>

      </v-row>

    </div>

    <!-- Edit Profile Dialog -->
    <v-dialog v-model="editDialog" max-width="600" scrollable :persistent="saving">
      <v-card outlined class="edit-dialog">
        <v-card-title class="dialog-title">
          Edit Profile.
        </v-card-title>

        <v-card-text>
          <!-- Profile Picture -->
          <div class="section-label">
            PROFILE PICTURE
          </div>

          <div class="profile-preview">
            <img v-if="imagePreview" :src="imagePreview" alt="Profile Preview" class="preview-photo"/>
            <v-icon v-else size="80" color="#999">
              mdi-account-outline
            </v-icon>

          </div>

          <!-- Upload Image -->
          <input
            ref="imageInput"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style="display: none"
            :disabled="saving"
            @change="imageFile = $event.target.files[0]; previewImage(imageFile); $event.target.value = ''"
          />

          <v-btn
            outlined
            block
            color="black"
            :disabled="saving"
            @click="$refs.imageInput.click()"
          >
            <v-icon left small>mdi-upload</v-icon>
            {{ imagePreview ? 'Change Image' : 'Upload Image' }}
          </v-btn>

          <div class="text-center mt-2 mb-5">
            JPG, PNG, WEBP — Max 5 MB
          </div>

          <!-- About Me -->
          <div class="section-label">ABOUT ME</div>

          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.firstName"
                label="First Name"
                outlined
                dense
                color="black"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.lastName"
                label="Last Name"
                outlined
                dense
                color="black"
              ></v-text-field>
            </v-col>
          </v-row>

          <v-text-field
            v-model="form.nickname"
            label="Nickname"
            outlined
            dense
            color="black"
          ></v-text-field>

          <!-- Education -->
          <div class="section-label">MY EDUCATION</div>

          <v-text-field
            v-model="form.university"
            label="University"
            outlined
            dense
            color="black"
          ></v-text-field>

          <v-text-field
            v-model="form.major"
            label="Major"
            outlined
            dense
            color="black"
          ></v-text-field>

          <!-- Interests -->
          <div class="section-label">
            LITTLE THINGS ABOUT ME
          </div>

          <v-textarea
            v-model="form.hobby"
            label="Hobbies"
            outlined
            dense
            rows="2"
            color="black"
          ></v-textarea>

          <v-textarea
            v-model="form.likes"
            label="Likes"
            outlined
            dense
            rows="2"
            color="black"
          ></v-textarea>

          <v-textarea
            v-model="form.dislikes"
            label="Dislikes"
            outlined
            dense
            rows="2"
            color="black"
          ></v-textarea>

        </v-card-text>

        <v-card-actions>

          <v-spacer></v-spacer>

          <v-btn
            outlined
            color="black"
            :disabled="saving"
            @click="editDialog = false"
          >
            Cancel
          </v-btn>

          <v-btn
            outlined
            color="black"
            :loading="saving"
            :disabled="saving"
            @click="saveProfile"
          >
            Save
          </v-btn>

        </v-card-actions>

      </v-card>

    </v-dialog>

    <!-- Footer -->
    <div class="page-footer">
      <span>WORKSHOP 01</span>
    </div>

  </v-container>
</template>

<script>
import axios from 'axios';
import { EventBus } from '@/EventBus';

export default {
  name: 'MeView',

  data() {
    return {
      profile: {},
      editDialog: false,
      saving: false,

      imageFile: null,
      imagePreview: '',
      originalImage: '',

      form: {
        firstName: '',
        lastName: '',
        nickname: '',
        university: '',
        major: '',
        hobby: '',
        likes: '',
        dislikes: ''
      }
    };
  },

  mounted() {
    this.getProfile();
  },

  methods: {

    // ดึงข้อมูล Profile
      async getProfile() {
        const token = localStorage.getItem('token');

        try {
          const response = await axios.get(
            'http://localhost:3001/auth/me',
            {
              headers: {
                Authorization: 'Bearer ' + token
              }
            }
          );

          this.profile = response.data.user;

        } catch (error) {
          this.handleError(error);
        }
      },

    // แสดงตัวอย่างรูปโปรไฟล์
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

    // เปิด Dialog และนำข้อมูลเดิมมาใส่
    openEditDialog() {
      this.imageFile = null;

      this.originalImage = this.profile.profileImage
        ? 'http://localhost:3001' + this.profile.profileImage
        : '';

      this.imagePreview = this.originalImage;

      this.form = {
        firstName: this.profile.firstName || '',
        lastName: this.profile.lastName || '',
        nickname: this.profile.nickname || '',
        university: this.profile.university || '',
        major: this.profile.major || '',
        hobby: this.profile.hobby || '',
        likes: this.profile.likes || '',
        dislikes: this.profile.dislikes || ''
      };

      this.editDialog = true;
    },

    // บันทึกข้อมูล Profile
    async saveProfile() {

      if (
        !this.form.firstName.trim() ||
        !this.form.lastName.trim()
      ) {
        EventBus.$emit('notify', {
          type: 'error',
          title: 'Missing information.',
          message: 'กรุณากรอกชื่อและนามสกุล'
        });
        return;
      }

      this.saving = true;

      const token = localStorage.getItem('token');

      // เตรียมข้อมูล Profile และไฟล์รูปภาพ
      const profileData = new FormData();

      profileData.append(
        'firstName',
        this.form.firstName.trim()
      );

      profileData.append(
        'lastName',
        this.form.lastName.trim()
      );

      profileData.append(
        'nickname',
        this.form.nickname
      );

      profileData.append(
        'university',
        this.form.university
      );

      profileData.append(
        'major',
        this.form.major
      );

      profileData.append(
        'hobby',
        this.form.hobby
      );

      profileData.append(
        'likes',
        this.form.likes
      );

      profileData.append(
        'dislikes',
        this.form.dislikes
      );

      // ส่งรูปโปรไฟล์เมื่อมีการเลือกไฟล์ใหม่
      if (this.imageFile) {
        profileData.append(
          'profileImage',
          this.imageFile
        );
      }

      try {
        const response = await axios.put(
          'http://localhost:3001/auth/me',
          profileData,
          {
            headers: {
              Authorization: 'Bearer ' + token
            }
          }
        );

        this.profile = response.data.user;

        this.editDialog = false;

        this.imageFile = null;
        this.imagePreview = '';
        this.originalImage = '';

        EventBus.$emit('notify', {
          type: 'success',
          title: 'Profile updated.',
          message: 'บันทึกข้อมูลส่วนตัวสำเร็จ'
        });

      } catch (error) {
        this.handleError(error);

      } finally {
        this.saving = false;
      }
    },

    // จัดการ Error
    handleError(error) {

      console.log(error);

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
    }

  }
};
</script>

<style scoped>
.me-page {
  max-width: 900px;
  padding-top: 40px;
  padding-bottom: 40px;
  color: #252525;
}

.page-label {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  letter-spacing: 1.5px;
  color: #777;
  margin-bottom: 24px;
}

/* Introduction */

.intro-section {
  margin-bottom: 24px;
}

.polaroid {
  position: relative;
  background-color: #fff;
  border: 1px solid #999;
  padding: 10px 10px 20px;
  max-width: 280px;
  margin: 12px auto;
  transform: rotate(-3deg);
}

.tape {
  position: absolute;
  top: -12px;
  left: 28%;
  width: 44%;
  height: 25px;
  background-color: rgba(221, 215, 200, 0.75);
  border: 1px solid #c8c2b3;
  transform: rotate(3deg);
  z-index: 1;
}

.profile-photo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 220px;
  background-color: #eeede8;
  border: 1px solid #aaa;
  overflow: hidden;
}

/* Profile Image */

.profile-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-caption {
  text-align: center;
  font-size: 20px;
  margin-top: 12px;
}

.intro-label {
  font-size: 14px;
  letter-spacing: 2px;
  color: #777;
}

.intro-title {
  font-size: 60px;
  font-weight: 400;
  line-height: 1.2;
  margin: 10px 0;
}

.full-name {
  font-size: 20px;
}

.intro-text {
  font-size: 22px;
  margin-top: 16px;
}

.handwritten-line {
  width: 110px;
  height: 8px;
  border-top: 1px solid #777;
  border-radius: 50%;
  transform: rotate(-3deg);
}

/* Edit Profile Button */

.profile-actions {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
}

.edit-profile-btn {
  border-color: #999;
  font-size: 14px;
}

.edit-profile-btn:hover {
  background-color: #eeede8;
}

/* Information Cards */

.paper-card {
  padding: 24px;
  border: 1px solid #999;
  border-radius: 6px;
  background-color: #fff;
  height: 100%;
  color: #252525;
}

.note-label {
  font-size: 13px;
  letter-spacing: 2px;
  color: #777;
  margin-bottom: 6px;
}

h2 {
  font-size: 28px;
  font-weight: 400;
  color: #252525;
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px dashed #ccc;
  font-size: 17px;
}

.info-row:last-child {
  border-bottom: none;
}

.info-row span:first-child {
  color: #777;
}

.info-row span:last-child {
  color: #252525;
  text-align: right;
  overflow-wrap: anywhere;
  min-width: 0;
}

/* Interests */

.interests-section {
  border: 1px dashed #999;
  border-radius: 4px;
  padding: 20px;
  margin-top: 24px;
}

.interest-card {
  background-color: #fff;
  border: 1px solid #bbb;
  padding: 16px;
  height: 100%;
  min-height: 130px;
  color: #252525;
  font-size: 16px;
}

.interest-label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #777;
  font-size: 16px;
  margin-bottom: 12px;
}

.hobby-card {
  transform: rotate(-1deg);
}

.dislike-card {
  transform: rotate(1deg);
}

/* Edit Profile Dialog */

.edit-dialog {
  background-color: #fff;
  border: 1px solid #999;
  border-radius: 6px;
  padding: 12px;
}

.dialog-title {
  font-size: 28px;
  font-weight: 400;
  color: #252525;
}

.section-label {
  font-size: 13px;
  letter-spacing: 1.5px;
  color: #777;
  border-bottom: 1px dashed #ccc;
  padding-bottom: 10px;
  margin-top: 12px;
  margin-bottom: 20px;
}

/* Profile Image Preview */

.profile-preview {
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

/* Footer */

.page-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #999;
  padding-top: 14px;
  margin-top: 32px;
  font-size: 13px;
  letter-spacing: 1px;
  color: #777;
}

/* Responsive */

@media (max-width: 600px) {
  .intro-title {
    font-size: 42px;
  }

  .paper-card {
    padding: 18px;
  }

  .hobby-card,
  .dislike-card {
    transform: none;
  }

  .page-footer {
    font-size: 11px;
  }
}
</style>