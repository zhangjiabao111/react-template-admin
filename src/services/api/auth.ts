import { http } from '@/utils/request'
import type { UserInfo, LoginForm } from '@/@types'

export const authApi = {
  // 登录
  login(data: LoginForm) {
    // 模拟登录
    return new Promise<{ token: string; userInfo: UserInfo }>((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock_token_' + Date.now(),
          userInfo: {
            id: '1',
            username: data.username,
            nickname: '管理员',
            avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
            roles: ['admin'],
            permissions: ['user:add', 'user:edit', 'user:delete', 'user:view'],
          },
        })
      }, 500)
    })
  },

  // 获取用户信息
  getUserInfo() {
    return http.get<UserInfo>('/auth/info')
  },

  // 登出
  logout() {
    return http.post('/auth/logout')
  },

  // 获取验证码
  getCaptcha() {
    return http.get('/auth/captcha')
  },
}
