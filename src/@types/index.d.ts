// 全局类型定义

// 用户信息
export interface UserInfo {
  id: string | number
  username: string
  nickname?: string
  avatar?: string
  email?: string
  phone?: string
  roles: string[]
  permissions: string[]
}

// 登录表单
export interface LoginForm {
  username: string
  password: string
  captcha?: string
  remember?: boolean
}

// 响应数据
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 分页参数
export interface PageParams {
  page: number
  size: number
}

// 分页响应
export interface PageResult<T = any> {
  list: T[]
  total: number
  page: number
  size: number
}

// 路由元信息
export interface RouteMeta {
  title?: string
  icon?: string
  hidden?: boolean
  keepAlive?: boolean
  permission?: string | string[]
}

// 菜单项
export interface MenuItem {
  path: string
  name?: string
  component?: string
  redirect?: string
  meta?: RouteMeta
  children?: MenuItem[]
}
