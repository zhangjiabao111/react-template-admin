import { defineStore } from 'pinia'
import type { UserInfo } from '@@types'

interface LoginState {
  userInfo: UserInfo | null
  token: string
}

export const useLoginStore = defineStore('login', {
  state: (): LoginState => ({
    userInfo: null,
    token: '',
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    userRole: (state) => state.userInfo?.role || 'guest',
    isAdmin: (state) => state.userInfo?.role === 'admin',
  },

  actions: {
    setUserInfo(info: UserInfo | null) {
      this.userInfo = info
    },

    setToken(token: string) {
      this.token = token
    },

    logout() {
      this.userInfo = null
      this.token = ''
    },
  },

  persist: {
    key: 'login-store',
    storage: localStorage,
    pick: ['userInfo', 'token'],
  },
})
