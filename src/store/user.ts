import { defineStore } from 'pinia'
import { setToken, removeToken } from '@utils/auth'

interface UserInfo {
  id: number
  username: string
  nickname?: string
  avatar?: string
  roles: string[]
  permissions: string[]
}

interface UserState {
  token: string
  userInfo: UserInfo | null
  roles: string[]
}

const mockUserInfo: UserInfo = {
  id: 1,
  username: 'admin',
  nickname: 'Admin',
  roles: ['admin'],
  permissions: ['*'],
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: '',
    userInfo: null,
    roles: [],
  }),

  actions: {
    async login(userInfo: { username: string; password: string }) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockToken = 'mock-token-' + Date.now()
          this.token = mockToken
          setToken(mockToken)
          resolve({ code: 200, data: { token: mockToken } })
        }, 200)
      })
    },

    async getUserInfo() {
      return new Promise((resolve) => {
        setTimeout(() => {
          this.userInfo = mockUserInfo
          this.roles = mockUserInfo.roles
          resolve({ code: 200, data: mockUserInfo })
        }, 200)
      })
    },

    async logout() {
      this.token = ''
      this.roles = []
      this.userInfo = null
      removeToken()
    },

    async resetToken() {
      this.token = ''
      this.roles = []
      this.userInfo = null
      removeToken()
    },
  },
})
