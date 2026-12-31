<template>
  <v-row>
    <v-col cols="8" md="8">
      <v-table height="510px" fixed-header density="compact">
        <thead>
          <tr>
            <th class="text-center text-white bg-primary">No</th>
            <th class="text-center text-white bg-primary">Email</th>
            <th class="text-center text-white bg-primary">User Name</th>
            <th class="text-center text-white bg-primary">Password</th>

            <th class="text-center text-white bg-primary">Status</th>
            <th class="text-center text-white bg-primary">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(item, index) in userList"
            :key="index"
            @click="selectedOne = item"
            :style="{
              backgroundColor: item.userId == selectedOne.userId ? '#def3ff' : 'transparent',
            }"
          >
            <td class="text-center">{{ index + 1 }}</td>
            <td class="text-left">{{ item.userEmail }}</td>
            <td class="text-left">{{ item.userName }}</td>
            <td class="text-left">{{ item.password }}</td>
            <td class="text-left">{{ item.status }}</td>
            <td class="text-center">
              <v-btn icon size="small" density="comfortable" @click="clickEdit(item)">
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
              <v-btn
                icon
                class="ml-2"
                size="small"
                density="comfortable"
                @click="clickDelete(item)"
              >
                <v-icon color="red">mdi-delete</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-col>
    <v-col cols="4" md="4">
      <v-row>
        <v-col cols="12" md="12">
          <v-text-field label="Email" v-model="user.userEmail" />
        </v-col>
        <v-col cols="12" md="12">
          <v-text-field label="User Name" v-model="user.userName" />
        </v-col>
        <v-col cols="12" md="12">
          <v-text-field label="Password" v-model="user.password" />
        </v-col>
        <v-col cols="12" md="12">
          <v-col cols="4" md="4" class="pl-1">
            <v-autocomplete
              :rules="[(v) => !!v || 'required']"
              v-model="user.status"
              item-text="status"
              :items="statusList"
              label="Status"
              name="status"
              return-object
              required
              density="compact"
              variant="outlined"
              filled
            >
            </v-autocomplete>
          </v-col>
        </v-col>
        <v-col cols="12" md="12" class="text-right mr-2">
          <v-btn @click="clickSaveOrupdate()">{{ saveOrupdate }}</v-btn>
        </v-col>
      </v-row>
    </v-col>
    <v-col>
      <v-snackbar :color="showColor" v-model="snackbar" timeout="2000">
        {{ errorMessage }}
      </v-snackbar>
    </v-col>
    <v-col>
      <v-dialog v-model="deleteDialog" max-width="500">
        <v-card>
          <v-card-text> Are you sure to delete {{ deleteUser.userEmail }}? </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text="Close" @click="deleteDialog = false"></v-btn>
            <v-btn text="Delete" color="red" @click="clickDeleteUser()"></v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>
<script>
import userService from '@/service/UserService'
export default {
  data: () => ({
    //message: "Hello Vue"
    snackbar: false,
    errorMessages: true,
    showColor: '',
    selectedOne: {},
    userList: [],
    userEmail: '',
    statusList: ['ADMIN', 'FINANCE', 'CUSTOMER'],
    user: { status: 'CUSTOMER' },
    saveOrupdate: 'SAVE',
    deleteDialog: false,
    deleteUser: {},
  }),
  props: {},
  mounted: function () {
    this.getUserList()
  },
  methods: {
    getSnackbar: function (errorMessage, showColor) {
      this.errorMessage = errorMessage
      this.showColor = showColor
      this.snackbar = true
    },
    clickDeleteUser: function () {
      this.deleteDialog = false
      userService
        .deleteUser(this.deleteUser.userId)
        .then(() => {
          this.getSnackbar('Successful', 'success')
          this.getUserList()
        })
        .catch((error) => {
          this.getSnackbar(error.response.data.message, 'error')
        })
    },
    clickDelete: function (item) {
      this.deleteUser = Object.assign({}, item)
      this.deleteDialog = true
    },
    clickEdit: function (item) {
      this.saveOrupdate = 'UPDATE'
      this.user = Object.assign({}, item)
    },
    getUserList: function () {
      userService
        .getUser()
        .then((response) => {
          this.userList.splice(0)
          this.userList.push(...response)
        })
        .catch((error) => {
          // this.$swal("Fail!", error.response.data.message, "error");
          this.errorMessage = error.response.data.message
          this.showColor = 'error'
          this.snackbar = true
        })
    },
    clickSaveOrupdate: function () {
      if ('SAVE' == this.saveOrupdate) {
        userService
          .addUser(this.user)
          .then(() => {
            this.user = {}
            this.user.status = 'CUSTOMER'
            this.getUserList()
            this.errorMessage = 'Successful!'
            this.showColor = 'success'
            this.snackbar = true
          })
          .catch((error) => {
            this.errorMessage = error.response.data.message
            this.showColor = 'error'
            this.snackbar = true
          })
      } else {
        userService
          .updateUser(this.user)
          .then(() => {
            this.user = {}
            this.user.status = 'CUSTOMER'
            this.getUserList()
            this.errorMessage = 'Successful!'
            this.showColor = 'success'
            this.snackbar = true
          })
          .catch((error) => {
            this.errorMessage = error.response.data.message
            this.showColor = 'error'
            this.snackbar = true
          })
      }
    },
  },
  watch: {},
  components: {},
}
</script>
<style scoped>
.v-data-table td,
.v-data-table th {
  padding: 0 1px !important;
}
</style>
