<template>
  <v-container class="home-page">

    <div class="page-label">
      <span>HOME</span>
      <span>✧ MY WORKSPACE</span>
    </div>

    <!-- Introduction -->
    <div class="home-intro">

      <div class="intro-label"> WORKSHOP
      </div>

      <h1>Welcome to my workshop space.</h1>

      <div class="intro-line"></div>

    </div>

    <!-- Workshop Cards -->
    <v-row>

      <v-col
        v-for="workshop in workshops"
        :key="workshop.number"
        cols="12"
        sm="4"
      >

        <v-card
          outlined
          :to="workshop.path"
          class="workshop-card"
        >

          <div class="workshop-number">
            {{ workshop.number }}
          </div>

          <h2>{{ workshop.title }}</h2>

          <p>{{ workshop.description }}</p>

          <div class="card-bottom">

            <span>Explore</span>

            <v-icon small color="#252525">
              mdi-arrow-top-right
            </v-icon>

          </div>

        </v-card>

      </v-col>

    </v-row>

    <!-- Footer -->
    <div class="page-footer">
      <span>VUE.JS WORKSHOP</span>
    </div>

  </v-container>
</template>

<script>
export default {
  name: 'HomeView',

  data() {
    return {
      workshops: [
        {
          number: '01',
          title: 'About me.',
          description: 'Get to know me a little better.',
          path: '/me'
        },
        {
          number: '02',
          title: 'Grade Calculator.',
          description: 'A simple way to calculate grades.',
          path: '/grade'
        },
        {
          number: '03',
          title: 'The Collection.',
          description: 'Explore our little shop.',
          path: '/product'
        }
      ]
    };
  }
};
</script>

<style scoped>

.home-page {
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

.home-intro {
  text-align: center;
  padding: 80px 0;
}

.intro-label {
  font-size: 14px;
  letter-spacing: 2px;
  color: #777;
  margin-bottom: 12px;
}

.home-intro h1 {
  font-size: 56px;
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 12px;
}

.home-intro p {
  font-size: 18px;
  color: #777;
  margin-bottom: 24px;
}

.intro-line {
  width: 60px;
  height: 1px;
  background-color: #999;
  margin: auto;
}

/* Workshop Cards */

.workshop-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 260px;
  padding: 24px;
  background-color: #fff;
  border: 1px solid #999;
  border-radius: 6px;
  color: #252525;
  text-decoration: none;
  transition: 0.2s ease;
}

.workshop-card:hover {
  transform: translateY(-5px);
  border-color: #252525;
  background-color: #f5f4f0;
}

.workshop-number {
  font-size: 42px;
  font-weight: 400;
  color: #999;
  margin-bottom: 28px;
}

.workshop-card h2 {
  font-size: 28px;
  font-weight: 400;
  margin-bottom: 8px;
}

.workshop-card p {
  font-size: 16px;
  color: #777;
  margin-bottom: 28px;
}

.card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #ccc;
  padding-top: 16px;
  margin-top: auto;
  font-size: 16px;
}

/* Footer */

.page-footer {
  border-top: 1px solid #999;
  padding-top: 16px;
  margin-top: 64px;
  font-size: 13px;
  letter-spacing: 1px;
  color: #777;
}

/* Responsive */

@media (max-width: 600px) {

  .home-page {
    padding: 24px 16px;
  }

  .home-intro {
    padding: 48px 0;
  }

  .home-intro h1 {
    font-size: 40px;
  }

  .workshop-card {
    min-height: 220px;
    padding: 20px;
  }

  .workshop-number {
    font-size: 36px;
    margin-bottom: 20px;
  }

  .page-footer {
    font-size: 11px;
    margin-top: 32px;
  }

}

</style>