import { http } from '@/utils/request'
import type { PageParams, PageResult } from '@/@types'

export interface UserItem {
  id: string
  username: string
  nickname: string
  email: string
  phone: string
  status: string
  createTime: string
}

export const userApi = {
  // 获取用户列表
  getList(params: PageParams & { username?: string; status?: string }) {
    return http.get<PageResult<UserItem>>('/user/list', params)
  },

  // 获取用户详情
  getDetail(id: string) {
    return http.get<UserItem>(`/user/${id}`)
  },

  // 新增用户
  create(data: Partial<UserItem>) {
    return http.post('/user', data)
  },

  // 更新用户
  update(id: string, data: Partial<UserItem>) {
    return http.put(`/user/${id}`, data)
  },

  // 删除用户
  delete(id: string) {
    return http.delete(`/user/${id}`)
  },
}
