import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo, LoginForm } from '@/@types'
import { http } from '@/utils/request'
import router from '@/router'

export const useUserStore = defineStore(
  'user',
  () => {
    // State
    const token = ref<string>('')
    const userInfo = ref<UserInfo | null>(null)
    const roles = ref<string[]>([])
    const permissions = ref<string[]>([])

    // Getters
    const isLoggedIn = computed(() => !!token.value)
    const hasRole = computed(() => (role: string) => roles.value.includes(role))
    const hasPermission = computed(
      () => (permission: string) => permissions.value.includes(permission)
    )

    // Actions
    const setToken = (newToken: string) => {
      token.value = newToken
    }

    const setUserInfo = (info: UserInfo) => {
      userInfo.value = info
      roles.value = info.roles || []
      permissions.value = info.permissions || []
    }

    // 登录
    const login = async (loginForm: LoginForm) => {
      // 模拟登录 - 本地验证
      return new Promise<{ token: string; userInfo: UserInfo }>((resolve, reject) => {
        setTimeout(() => {
          if (loginForm.username === 'admin' && loginForm.password === '123456') {
            const mockUserInfo: UserInfo = {
              id: '1',
              username: loginForm.username,
              nickname: '管理员',
              avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
              email: 'admin@example.com',
              phone: '13800138000',
              roles: ['admin'],
              permissions: ['user:add', 'user:edit', 'user:delete', 'user:view'],
            }
            const mockToken = 'mock_token_' + Date.now()
            setToken(mockToken)
            setUserInfo(mockUserInfo)
            resolve({
              token: mockToken,
              userInfo: mockUserInfo,
            })
          } else {
            reject(new Error('用户名或密码错误'))
          }
        }, 500)
      })
    }

    // 获取用户信息
    const getUserInfo = async () => {
      // 从本地存储恢复用户信息
      if (userInfo.value) {
        return userInfo.value
      }
      throw new Error('未登录')
    }

    // 登出
    const logout = async () => {
      token.value = ''
      userInfo.value = null
      roles.value = []
      permissions.value = []
      router.push('/login')
    }

    // 清除用户信息
    const clearUserInfo = () => {
      token.value = ''
      userInfo.value = null
      roles.value = []
      permissions.value = []
    }

    return {
      token,
      userInfo,
      roles,
      permissions,
      isLoggedIn,
      hasRole,
      hasPermission,
      setToken,
      setUserInfo,
      login,
      getUserInfo,
      logout,
      clearUserInfo,
    }
  },
  {
    persist: {
      key: 'user-store',
      paths: ['token', 'userInfo'],
    },
  }
)
