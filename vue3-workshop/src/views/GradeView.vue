<template>
  <v-container class="grade-page">

    <div class="page-label">
      <span>02</span>
      <span>✧ CALCULATOR</span>
    </div>

    <h1 class="page-title">Calculate Your Grade</h1>
    <p class="subtitle"> </p>

    <v-row>
      <!-- Score Input -->
      <v-col cols="12" md="6">
        <v-card variant="outlined" class="paper-card">
          <h2>Enter your score.</h2>
          <v-divider class="my-4"></v-divider>

          <p class="subtitle">Score (0 - 100)</p>

          <v-text-field v-model="score" placeholder="e.g. 85" variant="outlined" color="black"  hide-details  class="score-input">
          </v-text-field>

            <v-btn block size="large" variant="flat" color="#252525" class="mt-5 text-white" @click="calculateGrade">
            Calculate
            <v-icon end>mdi-arrow-right</v-icon>
            </v-btn>

          <v-btn block variant="outlined" class="mt-2" @click="score = ''; grade = ''">
            Reset
          </v-btn>

        </v-card>
      </v-col>

      <!-- Grade Result -->
      <v-col cols="12" md="6">
        <v-card variant="outlined" class="paper-card result-card">

          <span class="result-label">YOUR GRADE</span>

          <div class="grade-letter">
            {{ grade || '?' }}
          </div>

          <p class="subtitle">
            Your score: {{ score || '-' }} / 100
          </p>

        </v-card>
      </v-col>

    </v-row>

    <!-- Grading Scale -->
    <v-card variant="outlined" class="paper-card mt-4">
      <div class="section-header">
        <h2>Grading scale.</h2>
        <span class="subtitle">Reference</span>
      </div>

      <div class="grade-scale">
        <div class="scale-item" :class="{ active: grade === 'A' }">
          <h2>A</h2>
          <span>80 - 100</span>
        </div>

        <div class="scale-item" :class="{ active: grade === 'B' }">
          <h2>B</h2>
          <span>70 - &lt;80</span>
        </div>
        
        <div class="scale-item" :class="{ active: grade === 'C' }">
          <h2>C</h2>
          <span>60 - &lt;70</span>
        </div>

        <div class="scale-item" :class="{ active: grade === 'D' }">
          <h2>D</h2>
          <span>50 - &lt;60</span>
        </div>

        <div class="scale-item" :class="{ active: grade === 'F' }">
          <h2>F</h2>
          <span>0 - &lt;50</span>
        </div>
      </div>

    </v-card>

    <!-- Footer -->
    <div class="page-footer">
      <span>WORKSHOP 02</span>
    </div>

  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useNotificationStore } from '@/stores/notification'

const notificationStore = useNotificationStore()

const score = ref('')
const grade = ref('')

function calculateGrade() {
  const input = String(score.value ?? '').trim()
  const number = Number(input)

  grade.value = ''

  if (input === '') {
    notificationStore.showNotification({
    type: 'error',
    title: 'Score required.',
    message: 'กรุณากรอกคะแนน'
    })
    return
  }

  if (isNaN(number)) {
    notificationStore.showNotification({
      type: 'error',
      title: 'Invalid input.',
      message: 'กรุณากรอกตัวเลขเท่านั้น'
    })
    return
  }

  if (number < 0 || number > 100) {
    notificationStore.showNotification({
      type: 'error',
      title: 'Invalid score.',
      message: 'กรุณากรอกคะแนนระหว่าง 0 - 100'
    })
    return
  }

  if (number >= 80) {
    grade.value = 'A'
  } else if (number >= 70) {
    grade.value = 'B'
  } else if (number >= 60) {
    grade.value = 'C'
  } else if (number >= 50) {
    grade.value = 'D'
  } else {
    grade.value = 'F'
  }
}
</script>

<style scoped>
.grade-page {
  max-width: 900px;
  padding-top: 40px;
  padding-bottom: 40px;
}

.page-label {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  letter-spacing: 1.5px;
  color: #777;
  margin-bottom: 20px;
}

.page-title {
  font-size: 42px;
  font-weight: 400;
  line-height: 1.2;
}

.subtitle {
  color: #777;
  font-size: 17px;
}

.paper-card {
  padding: 24px;
  border: 1px solid #999;
  border-radius: 6px;
  background-color: #fff;
  height: 100%;
}

.paper-card h2 {
  font-size: 26px;
  font-weight: 400;
}

.score-input {
  font-size: 22px;
}

.v-btn {
  text-transform: none;
  font-size: 18px;
  letter-spacing: 0.5px;
  border-radius: 4px;
}

.result-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  min-height: 300px;
}

.result-label {
  font-size: 15px;
  letter-spacing: 2px;
  color: #777;
}

.grade-letter {
  font-size: 110px;
  line-height: 1.3;
  min-width: 130px;
  border-bottom: 1px dashed #aaa;
  margin: 12px 0 16px;
  color: #252525;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.grade-scale {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.scale-item {
  text-align: center;
  padding: 14px 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #faf9f6;
}

.scale-item h2 {
  font-size: 32px;
}

.scale-item span {
  font-size: 15px;
}

.scale-item.active {
  background-color: #252525;
  color: white;
  border-color: #252525;
}

.page-footer {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #aaa;
  margin-top: 28px;
  padding-top: 14px;
  font-size: 13px;
  letter-spacing: 1px;
  color: #777;
}

@media (max-width: 600px) {
  .page-title {
    font-size: 32px;
  }

  .paper-card {
    padding: 18px;
  }

  .grade-scale {
    gap: 5px;
  }

  .scale-item span {
    font-size: 12px;
  }
}
</style>