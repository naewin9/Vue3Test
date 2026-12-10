
<template>
  <div>
    <h1>API Connect</h1>

    <v-text-field
      v-model="token"
      label="Admin JWT Token"
      type="password"
    ></v-text-field>

    <v-btn color="success" @click="newItem()">
      NEW ITEM
    </v-btn>

    <v-row>
      <v-col cols="3" v-for="(item, index) in apidata" :key="index">
        <v-card width="350">
          <v-img
            src="https://static.wikia.nocookie.net/elegante/images/f/fd/Oogway.jpg/revision/latest?cb=20100217231252"
          ></v-img>

          <v-card-title>
            {{ item.username }} {{ item.firstName }}
          </v-card-title>

          <v-card-actions>
            <v-btn color="success" @click="editItem(item)">
              EDIT
            </v-btn>

            <v-btn color="error" @click="deleteItem(item)">
              DELETE
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="dialogedit" max-width="500px">
      <v-card>
        <v-card-title>
          {{ savemode }}
        </v-card-title>

        <v-card-text>
          <v-row>
            <v-col cols="6">
              <v-text-field
                label="Username"
                v-model="postdata.username"
                :disabled="id !== ''"
              ></v-text-field>
            </v-col>

            <v-col cols="6" v-if="id === ''">
              <v-text-field
                label="Password"
                type="password"
                v-model="postdata.password"
              ></v-text-field>
            </v-col>

            <v-col cols="6">
              <v-text-field
                label="First Name"
                v-model="postdata.firstName"
              ></v-text-field>
            </v-col>

            <v-col cols="6">
              <v-text-field
                label="Last Name"
                v-model="postdata.lastName"
              ></v-text-field>
            </v-col>

            <v-col cols="6">
              <v-select
                label="Gender"
                :items="['male', 'female', 'other']"
                v-model="postdata.gender"
              ></v-select>
            </v-col>

            <v-col cols="6">
              <v-text-field
                label="Age"
                type="number"
                v-model.number="postdata.age"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn color="error" @click="closeItem()">
            CANCEL
          </v-btn>

          <v-btn color="success" @click="saveSelect()">
            SAVE
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      apidata: [],
      token: '',
      id: '',
      dialogedit: false,

      postdata: {
        username: '',
        password: '',
        firstName: '',
        lastName: '',
        gender: '',
        age: ''
      }
    }
  },

  computed: {
    savemode() {
      return this.id === '' ? 'NewItem' : 'editItem'
    }
  },

  created() {
    this.geatdata()
  },

  methods: {
    geatdata() {
      this.axios.get('http://localhost:3000/users')
        .then((response) => {
          console.log(response.data)
          this.apidata = response.data.users
        })
        .catch((error) => {
          console.log(error)
        })
    },

    newItem() {
      this.id = ''
      this.postdata = {
        username: '',
        password: '',
        firstName: '',
        lastName: '',
        gender: '',
        age: ''
      }
      this.dialogedit = true
    },

    editItem(item) {
      this.id = item._id

      this.postdata = {
        username: item.username,
        password: '',
        firstName: item.firstName,
        lastName: item.lastName,
        gender: item.gender,
        age: item.age
      }

      this.dialogedit = true
    },

    closeItem() {
      this.dialogedit = false
      this.id = ''
    },

    saveSelect() {
      if (this.id !== '') {
        this.savePutdata()
      } else {
        this.savePostdata()
      }
    },

    async savePostdata() {
      try {
        const response = await this.axios.post(
          'http://localhost:3000/users',
          this.postdata,
          {
            headers: {
              Authorization: 'Bearer ' + this.token
            }
          }
        )

        console.log(response.data)
        alert('Save complete')
        this.geatdata()
        this.closeItem()

      } catch (error) {
        console.log(error)
        alert(error.response?.data?.message || error.message)
      }
    },

    async savePutdata() {
      try {
        const response = await this.axios.put(
          'http://localhost:3000/users/' + this.id,
          {
            firstName: this.postdata.firstName,
            lastName: this.postdata.lastName,
            gender: this.postdata.gender,
            age: this.postdata.age
          },
          {
            headers: {
              Authorization: 'Bearer ' + this.token
            }
          }
        )

        console.log(response.data)
        alert('Update complete')
        this.geatdata()
        this.closeItem()

      } catch (error) {
        console.log(error)
        alert(error.response?.data?.message || error.message)
      }
    },

    async deleteItem(item) {
      if (confirm('Delete ' + item.username + ' ?')) {
        try {
          const response = await this.axios.delete(
            'http://localhost:3000/users/' + item._id,
            {
              headers: {
                Authorization: 'Bearer ' + this.token
              }
            }
          )

          console.log(response.data)
          alert('Delete complete')
          this.geatdata()

        } catch (error) {
          console.log(error)
          alert(error.response?.data?.message || error.message)
        }
      }
    }
  }
}
</script>

<style>
</style>
