import { describe, it, expect } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

describe('Login Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should have correct initial state', async () => {
    const { useLoginStore } = await import('@store/login')
    const store = useLoginStore()

    expect(store.userInfo).toBeNull()
    expect(store.token).toBe('')
    expect(store.isLoggedIn).toBe(false)
  })

  it('should set user info correctly', async () => {
    const { useLoginStore } = await import('@store/login')
    const store = useLoginStore()

    const userInfo = {
      id: 1,
      username: 'admin',
      nickname: '管理员',
      role: 'admin',
    }

    store.setUserInfo(userInfo)
    expect(store.userInfo).toEqual(userInfo)
    expect(store.isAdmin).toBe(true)
  })

  it('should logout correctly', async () => {
    const { useLoginStore } = await import('@store/login')
    const store = useLoginStore()

    store.setToken('test-token')
    store.setUserInfo({ id: 1, username: 'test', nickname: '测试', role: 'user' })

    store.logout()

    expect(store.token).toBe('')
    expect(store.userInfo).toBeNull()
  })
})
