import { defineStore } from 'pinia'
import { RouteRecordRaw } from 'vue-router'
import { constantRoutes, asyncRoutes } from '@config/router'
import { filterAsyncRoutes } from '@utils/permission'

interface PermissionState {
  routes: RouteRecordRaw[]
  addRoutes: RouteRecordRaw[]
}

export const usePermissionStore = defineStore('permission', {
  state: (): PermissionState => ({
    routes: [],
    addRoutes: [],
  }),

  getters: {
    allRoutes: (state) => [...constantRoutes, ...state.addRoutes],
  },

  actions: {
    async generateRoutes(roles: string[]) {
      let accessedRoutes
      if (roles.includes('admin')) {
        accessedRoutes = asyncRoutes || []
      } else {
        accessedRoutes = filterAsyncRoutes(asyncRoutes, roles)
      }
      this.routes = accessedRoutes
      this.addRoutes = accessedRoutes
      return accessedRoutes
    },
  },
})
