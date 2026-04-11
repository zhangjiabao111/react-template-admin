import { describe, it, expect } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

describe('Global Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should have correct initial state', async () => {
    const { useGlobalStore } = await import('@store/global')
    const store = useGlobalStore()

    expect(store.primaryColor).toBe('#409eff')
    expect(store.sidebarCollapsed).toBe(false)
    expect(store.language).toBe('zh-CN')
  })

  it('should toggle sidebar', async () => {
    const { useGlobalStore } = await import('@store/global')
    const store = useGlobalStore()

    expect(store.sidebarCollapsed).toBe(false)
    store.toggleSidebar()
    expect(store.sidebarCollapsed).toBe(true)
    store.toggleSidebar()
    expect(store.sidebarCollapsed).toBe(false)
  })

  it('should set primary color', async () => {
    const { useGlobalStore } = await import('@store/global')
    const store = useGlobalStore()

    store.setPrimaryColor('#ff0000')
    expect(store.primaryColor).toBe('#ff0000')
  })
})
