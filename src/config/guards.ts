import router from './router'
import { useLoginStore } from '@store/login'
import { ElMessage } from 'element-plus'
import type { RouteLocationNormalized } from 'vue-router'

const whiteList = ['/login', '/404']

router.beforeEach(async (to: RouteLocationNormalized, _from: RouteLocationNormalized, next) => {
  document.title = `${to.meta.title || 'Vue Admin'} - Vue Template Admin`

  const loginStore = useLoginStore()
  const hasToken = loginStore.token

  if (hasToken) {
    if (to.path === '/login') {
      next({ path: '/' })
    } else {
      const hasUserInfo = loginStore.userInfo
      if (hasUserInfo) {
        next()
      } else {
        try {
          await loginStore.setUserInfo({
            id: 1,
            username: 'admin',
            nickname: '管理员',
            role: 'admin',
          })
          next({ ...to, replace: true })
        } catch (error) {
          await loginStore.logout()
          ElMessage.error('获取用户信息失败，请重新登录')
          next(`/login?redirect=${to.path}`)
        }
      }
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next(`/login?redirect=${to.path}`)
    }
  }
})

router.afterEach(() => {})
