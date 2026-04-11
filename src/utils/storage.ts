// 本地存储封装

const prefix = 'vue_admin_'

export const storage = {
  // localStorage
  local: {
    get<T = any>(key: string): T | null {
      try {
        const item = localStorage.getItem(prefix + key)
        return item ? JSON.parse(item) : null
      } catch {
        return null
      }
    },
    set(key: string, value: any): void {
      localStorage.setItem(prefix + key, JSON.stringify(value))
    },
    remove(key: string): void {
      localStorage.removeItem(prefix + key)
    },
    clear(): void {
      localStorage.clear()
    },
  },

  // sessionStorage
  session: {
    get<T = any>(key: string): T | null {
      try {
        const item = sessionStorage.getItem(prefix + key)
        return item ? JSON.parse(item) : null
      } catch {
        return null
      }
    },
    set(key: string, value: any): void {
      sessionStorage.setItem(prefix + key, JSON.stringify(value))
    },
    remove(key: string): void {
      sessionStorage.removeItem(prefix + key)
    },
    clear(): void {
      sessionStorage.clear()
    },
  },
}

export default storage
