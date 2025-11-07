import { reactive } from 'vue'

const state = reactive({
  user: null, // { name, role }
})

export default {
  state,
  login(name, role) {
    state.user = { name, role }
  },
  logout() {
    state.user = null
  },
}
