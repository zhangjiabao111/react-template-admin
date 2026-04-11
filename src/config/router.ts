import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import type { RouteMeta } from '@@types'

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@layouts/Login.vue'),
    meta: { title: '登录', hidden: true } as RouteMeta,
  },
]

export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@layouts/index.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('@pages/Dashboard/index.vue'),
        meta: { title: 'Dashboard', icon: 'Odometer' } as RouteMeta,
      },
      {
        path: '/form',
        name: 'FormPage',
        component: () => import('@pages/FormPage/index.vue'),
        meta: { title: '表单页', icon: 'Edit' } as RouteMeta,
      },
      {
        path: '/table',
        name: 'TablePage',
        component: () => import('@pages/TablePage/index.vue'),
        meta: { title: '列表页', icon: 'Grid' } as RouteMeta,
      },
      {
        path: '/detail',
        name: 'DetailPage',
        component: () => import('@pages/DetailPage/index.vue'),
        meta: { title: '详情页', icon: 'Document' } as RouteMeta,
      },
      {
        path: '/account/center',
        name: 'AccountCenter',
        component: () => import('@pages/AccountPage/AccountCenter.vue'),
        meta: { title: '个人中心', icon: 'User' } as RouteMeta,
      },
      {
        path: '/account/settings',
        name: 'AccountSettings',
        component: () => import('@pages/AccountPage/AccountSettings.vue'),
        meta: { title: '个人设置', icon: 'Setting' } as RouteMeta,
      },
    ],
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@components/ErrorPage.vue'),
    meta: { title: '404', hidden: true } as RouteMeta,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: [...constantRoutes, ...asyncRoutes],
})

export default router
