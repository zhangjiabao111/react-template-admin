import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@store/user'
import { usePermissionStore } from '@store/permission'
import { ElMessage } from 'element-plus'
import { getToken } from '@utils/auth'

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@pages/login/index.vue'),
    meta: { hidden: true },
  },
  {
    path: '/404',
    name: 'Page404',
    component: () => import('@components/ErrorPage/404.vue'),
    meta: { hidden: true },
  },
  {
    path: '/401',
    name: 'Page401',
    component: () => import('@components/ErrorPage/401.vue'),
    meta: { hidden: true },
  },
  {
    path: '/',
    component: () => import('@/layouts/index.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@pages/dashboard/index.vue'),
        meta: {
          title: '仪表盘',
          icon: 'DataLine',
          affix: true,
        },
      },
    ],
  },
]

export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/system',
    redirect: '/system/user',
    name: 'System',
    meta: {
      title: '系统管理',
      icon: 'Setting',
      roles: ['admin'],
    },
    children: [
      {
        path: 'user',
        name: 'UserManagement',
        component: () => import('@pages/system/user.vue'),
        meta: {
          title: '用户管理',
          icon: 'User',
          roles: ['admin'],
        },
      },
      {
        path: 'role',
        name: 'RoleManagement',
        component: () => import('@pages/system/role.vue'),
        meta: {
          title: '角色管理',
          icon: 'Lock',
          roles: ['admin'],
        },
      },
    ],
  },
  {
    path: '/table',
    name: 'Table',
    meta: {
      title: '表格页面',
      icon: 'Grid',
    },
    children: [
      {
        path: 'index',
        name: 'TablePage',
        component: () => import('@pages/table/index.vue'),
        meta: {
          title: '表格页面',
          icon: 'Grid',
        },
      },
    ],
  },
  {
    path: '/form',
    name: 'Form',
    meta: {
      title: '表单页面',
      icon: 'DocumentCopy',
    },
    children: [
      {
        path: 'index',
        name: 'FormPage',
        component: () => import('@pages/form/index.vue'),
        meta: {
          title: '表单页面',
          icon: 'DocumentCopy',
        },
      },
    ],
  },
  {
    path: '/detail',
    name: 'Detail',
    meta: {
      title: '详情页面',
      icon: 'Document',
    },
    children: [
      {
        path: 'index',
        name: 'DetailPage',
        component: () => import('@pages/detail/index.vue'),
        meta: {
          title: '详情页面',
          icon: 'Document',
        },
      },
    ],
  },
  {
    path: '/account',
    redirect: '/account/center',
    name: 'Account',
    meta: {
      title: '个人中心',
      icon: 'UserFilled',
    },
    children: [
      {
        path: 'center',
        name: 'AccountCenter',
        component: () => import('@pages/account/center.vue'),
        meta: {
          title: '个人信息',
          icon: 'User',
        },
      },
      {
        path: 'settings',
        name: 'AccountSettings',
        component: () => import('@pages/account/settings.vue'),
        meta: {
          title: '个人设置',
          icon: 'Setting',
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior: () => ({ top: 0 }),
})

const whiteList = ['/login', '/404', '/401']

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const permissionStore = usePermissionStore()
  const hasToken = getToken()

  if (hasToken) {
    if (to.path === '/login') {
      next({ path: '/' })
    } else {
      const hasRoles = userStore.roles && userStore.roles.length > 0
      if (hasRoles) {
        next()
      } else {
        try {
          await userStore.getUserInfo()
          const { roles } = userStore
          const accessRoutes = await permissionStore.generateRoutes(roles)
          
          accessRoutes.forEach((route) => {
            router.addRoute('/', route)
          })
          
          router.addRoute({
            path: '/:pathMatch(.*)*',
            redirect: '/404',
          })

          next({ ...to, replace: true })
        } catch (error) {
          await userStore.resetToken()
          ElMessage.error((error as Error).message || '验证失败，请重新登录')
          next(`/login?redirect=${to.path}`)
        }
      }
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next(`/login?redirect=${to.path}`)
    }
  }
})

export default router
