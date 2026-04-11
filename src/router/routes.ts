import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/layouts/index.vue'

// 常量路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/login/index.vue'),
    meta: { hidden: true },
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/pages/error/404.vue'),
    meta: { hidden: true },
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/pages/dashboard/index.vue'),
        meta: { title: '首页', icon: 'HomeFilled', affix: true },
      },
    ],
  },
]

// 动态路由
export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/form',
    name: 'FormParent',
    component: Layout,
    redirect: '/form/index',
    meta: { title: '表单页', icon: 'EditPen' },
    children: [
      {
        path: 'index',
        name: 'Form',
        component: () => import('@/pages/form/index.vue'),
        meta: { title: '基础表单', icon: 'Edit' },
      },
    ],
  },
  {
    path: '/table',
    name: 'TableParent',
    component: Layout,
    redirect: '/table/index',
    meta: { title: '列表页', icon: 'Grid' },
    children: [
      {
        path: 'index',
        name: 'Table',
        component: () => import('@/pages/table/index.vue'),
        meta: { title: '基础表格', icon: 'List' },
      },
    ],
  },
  {
    path: '/detail',
    name: 'DetailParent',
    component: Layout,
    redirect: '/detail/index',
    meta: { title: '详情页', icon: 'Document' },
    children: [
      {
        path: 'index',
        name: 'Detail',
        component: () => import('@/pages/detail/index.vue'),
        meta: { title: '基础详情', icon: 'DocumentCopy' },
      },
    ],
  },
  {
    path: '/account',
    name: 'AccountParent',
    component: Layout,
    redirect: '/account/center',
    meta: { title: '个人页', icon: 'UserFilled' },
    children: [
      {
        path: 'center',
        name: 'AccountCenter',
        component: () => import('@/pages/account/center.vue'),
        meta: { title: '个人中心', icon: 'User' },
      },
      {
        path: 'settings',
        name: 'AccountSettings',
        component: () => import('@/pages/account/settings.vue'),
        meta: { title: '个人设置', icon: 'Setting' },
      },
    ],
  },
  // 404 页面必须放在最后
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: { hidden: true },
  },
]
