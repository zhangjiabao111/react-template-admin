import { defineStore } from 'pinia'

interface GlobalState {
  primaryColor: string
  sidebarCollapsed: boolean
  language: string
}

export const useGlobalStore = defineStore('global', {
  state: (): GlobalState => ({
    primaryColor: '#409eff',
    sidebarCollapsed: false,
    language: 'zh-CN',
  }),

  getters: {
    getPrimaryColor: (state) => state.primaryColor,
    isSidebarCollapsed: (state) => state.sidebarCollapsed,
  },

  actions: {
    setPrimaryColor(color: string) {
      this.primaryColor = color
      document.documentElement.style.setProperty('--el-color-primary', color)
    },

    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },

    setLanguage(lang: string) {
      this.language = lang
    },
  },

  persist: {
    key: 'global-store',
    storage: localStorage,
    pick: ['primaryColor', 'sidebarCollapsed', 'language'],
  },
})
