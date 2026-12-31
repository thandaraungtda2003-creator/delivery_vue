import axios from '../config'

class UserService {
  axios
  constructor() {
    this.axios = axios
  }

  getUser() {
    let url = `/user`
    return axios.get(url).then((request) => request.data)
  }

  addUser(user) {
    let url = `/user`
    return this.axios.post(url, user).then((request) => request.data)
  }
  updateUser(user) {
    let url = `/user/${user.userId}`
    return this.axios.put(url, user).then((request) => request.data)
  }
  deleteUser(userId) {
    let url = `/user/${userId}`
    return this.axios.delete(url).then((request) => request.data)
  }
}

const service = new UserService()
export default service
