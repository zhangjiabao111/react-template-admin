import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { constantRoutes, asyncRoutes } from '@/router/routes'

export const usePermissionStore = defineStore('permission', () => {
  // State
  const routes = ref<RouteRecordRaw[]>([])
  const addRoutes = ref<RouteRecordRaw[]>([])
  const sidebarRouters = ref<RouteRecordRaw[]>([])

  // Getters
  const getRoutes = computed(() => routes.value)
  const getSidebarRouters = computed(() => sidebarRouters.value)

  // Actions
  const setRoutes = (newRoutes: RouteRecordRaw[]) => {
    addRoutes.value = newRoutes
    routes.value = constantRoutes.concat(newRoutes)
  }

  const setSidebarRouters = (routers: RouteRecordRaw[]) => {
    sidebarRouters.value = routers
  }

  // 生成动态路由
  const generateRoutes = async (roles: string[]): Promise<RouteRecordRaw[]> => {
    return new Promise((resolve) => {
      let accessedRoutes: RouteRecordRaw[]

      if (roles.includes('admin')) {
        accessedRoutes = asyncRoutes || []
      } else {
        accessedRoutes = filterAsyncRoutes(asyncRoutes, roles)
      }

      setRoutes(accessedRoutes)
      setSidebarRouters(accessedRoutes)
      resolve(accessedRoutes)
    })
  }

  // 过滤路由
  const filterAsyncRoutes = (routes: RouteRecordRaw[], roles: string[]): RouteRecordRaw[] => {
    const res: RouteRecordRaw[] = []

    routes.forEach((route) => {
      const tmp = { ...route }
      if (hasPermission(roles, tmp)) {
        if (tmp.children) {
          tmp.children = filterAsyncRoutes(tmp.children, roles)
        }
        res.push(tmp)
      }
    })

    return res
  }

  // 检查权限
  const hasPermission = (roles: string[], route: RouteRecordRaw): boolean => {
    if (route.meta && route.meta.roles) {
      return roles.some((role) => (route.meta!.roles as string[]).includes(role))
    }
    return true
  }

  return {
    routes,
    addRoutes,
    sidebarRouters,
    getRoutes,
    getSidebarRouters,
    setRoutes,
    setSidebarRouters,
    generateRoutes,
  }
})
