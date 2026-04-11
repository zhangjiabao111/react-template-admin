export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar?: string
  email?: string
  role: string
}

export interface MenuItem {
  path: string
  name?: string
  meta?: RouteMeta
  children?: MenuItem[]
}

export interface RouteMeta {
  title: string
  icon?: string
  hidden?: boolean
  roles?: string[]
  keepAlive?: boolean
}

export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

export interface PaginationParams {
  page: number
  pageSize: number
}

export interface PaginationResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}
