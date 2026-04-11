import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useThemeStore = defineStore(
  'theme',
  () => {
    // State
    const primaryColor = ref('#409EFF')
    const isDark = ref(false)
    const sidebarCollapsed = ref(false)
    const language = ref('zh-CN')

    // Getters
    const currentLanguage = computed(() => language.value)

    // Actions
    const setPrimaryColor = (color: string) => {
      primaryColor.value = color
      document.documentElement.style.setProperty('--el-color-primary', color)
    }

    const toggleDark = () => {
      isDark.value = !isDark.value
      if (isDark.value) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }

    const toggleSidebar = () => {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    const setLanguage = (lang: string) => {
      language.value = lang
    }

    const initTheme = () => {
      document.documentElement.style.setProperty('--el-color-primary', primaryColor.value)
      if (isDark.value) {
        document.documentElement.classList.add('dark')
      }
    }

    return {
      primaryColor,
      isDark,
      sidebarCollapsed,
      language,
      currentLanguage,
      setPrimaryColor,
      toggleDark,
      toggleSidebar,
      setLanguage,
      initTheme,
    }
  },
  {
    persist: {
      key: 'theme-store',
      paths: ['primaryColor', 'isDark', 'sidebarCollapsed', 'language'],
    },
  }
)
