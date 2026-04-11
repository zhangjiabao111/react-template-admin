import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../modules/user'

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should initialize with empty state', () => {
    const userStore = useUserStore()
    expect(userStore.token).toBe('')
    expect(userStore.userInfo).toBeNull()
    expect(userStore.roles).toEqual([])
    expect(userStore.permissions).toEqual([])
  })

  it('should set token correctly', () => {
    const userStore = useUserStore()
    userStore.setToken('test-token')
    expect(userStore.token).toBe('test-token')
  })

  it('should set user info correctly', () => {
    const userStore = useUserStore()
    const mockUserInfo = {
      id: '1',
      username: 'admin',
      nickname: '管理员',
      roles: ['admin'],
      permissions: ['user:view'],
    }
    userStore.setUserInfo(mockUserInfo as any)
    expect(userStore.userInfo).toEqual(mockUserInfo)
    expect(userStore.roles).toEqual(['admin'])
    expect(userStore.permissions).toEqual(['user:view'])
  })

  it('should clear user info on logout', () => {
    const userStore = useUserStore()
    userStore.setToken('test-token')
    userStore.setUserInfo({
      id: '1',
      username: 'admin',
      roles: ['admin'],
      permissions: ['user:view'],
    } as any)

    userStore.clearUserInfo()

    expect(userStore.token).toBe('')
    expect(userStore.userInfo).toBeNull()
    expect(userStore.roles).toEqual([])
    expect(userStore.permissions).toEqual([])
  })
})
