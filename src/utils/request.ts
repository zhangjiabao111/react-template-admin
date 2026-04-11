import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { ElMessage } from 'element-plus'
import { useLoginStore } from '@store/login'
import type { ApiResponse } from '@@types'

interface RequestOptions {
  url: string
  method?: AxiosRequestConfig['method']
  data?: AxiosRequestConfig['data']
  params?: AxiosRequestConfig['params']
  headers?: AxiosRequestConfig['headers']
}

class HttpClient {
  private readonly instance: AxiosInstance

  constructor(baseURL?: string) {
    this.instance = axios.create({
      baseURL: baseURL || import.meta.env.VITE_API_BASE_URL || '',
      timeout: 10000,
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const loginStore = useLoginStore()
        if (loginStore.token) {
          config.headers.Authorization = `Bearer ${loginStore.token}`
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      },
    )

    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        const res = response.data
        if (res.code !== 200 && res.code !== 0) {
          ElMessage.error(res.message || '请求失败')
          return Promise.reject(new Error(res.message || 'Error'))
        }
        return response
      },
      (error) => {
        const status = error.response?.status
        let message = error.message || '请求失败'

        if (status === 401) {
          message = '登录已过期，请重新登录'
          const loginStore = useLoginStore()
          loginStore.logout()
          window.location.href = '/login'
        } else if (status === 403) {
          message = '没有权限访问'
        } else if (status === 404) {
          message = '请求资源不存在'
        } else if (status === 500) {
          message = '服务器错误'
        }

        ElMessage.error(message)
        return Promise.reject(error)
      },
    )
  }

  public async request<T = any>(options: RequestOptions): Promise<ApiResponse<T>> {
    const { url, method = 'GET', data, params, headers } = options

    const response = await this.instance.request<T, AxiosResponse<ApiResponse<T>>>({
      url,
      method,
      data,
      params,
      headers,
    })

    return {
      code: response.status,
      message: response.statusText,
      data: response.data,
    }
  }

  public get<T = any>(url: string, params?: any, headers?: any): Promise<ApiResponse<T>> {
    return this.request<T>({ url, method: 'GET', params, headers })
  }

  public post<T = any>(url: string, data?: any, headers?: any): Promise<ApiResponse<T>> {
    return this.request<T>({ url, method: 'POST', data, headers })
  }

  public put<T = any>(url: string, data?: any, headers?: any): Promise<ApiResponse<T>> {
    return this.request<T>({ url, method: 'PUT', data, headers })
  }

  public delete<T = any>(url: string, params?: any, headers?: any): Promise<ApiResponse<T>> {
    return this.request<T>({ url, method: 'DELETE', params, headers })
  }
}

const http = new HttpClient()

export default http
