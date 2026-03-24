import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  CancelTokenSource,
} from "axios";
import { message } from "antd";

// ==================== 类型定义 ====================
interface IRequestOptions {
  url: string;
  method: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
  timeout?: number;
  cancelToken?: CancelTokenSource;
}

interface IResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// ==================== HTTP 客户端类 ====================
class HttpClient {
  private readonly instance: AxiosInstance;
  private cancelTokens: Map<string, CancelTokenSource> = new Map();

  constructor(baseURL?: string, timeout: number = 30000) {
    this.instance = axios.create({
      baseURL,
      timeout,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // 请求拦截器
    this.instance.interceptors.request.use(
      this.handleRequest,
      this.handleError
    );

    // 响应拦截器
    this.instance.interceptors.response.use(
      this.handleSuccessResponse,
      this.handleErrorResponse
    );
  }

  // 请求拦截处理
  private handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    // 可在此处添加 token 等认证信息
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }

  // 响应成功处理
  private handleSuccessResponse(response: AxiosResponse): AxiosResponse {
    return response;
  }

  // 错误处理（通用）
  private handleError(error: any): Promise<never> {
    return Promise.reject(error);
  }

  // 响应错误处理
  private handleErrorResponse(error: any): Promise<never> {
    if (axios.isCancel(error)) {
      console.log("请求已取消:", error.message);
      return Promise.reject(error);
    }

    const errorMessage =
      error.response?.data?.message || error.message || "请求失败";
    const statusCode = error.response?.status;

    // 根据状态码处理不同错误
    switch (statusCode) {
      case 400:
        message.error("请求参数错误: " + errorMessage);
        break;
      case 401:
        message.error("未授权，请重新登录");
        // 可在此处触发登出逻辑
        break;
      case 403:
        message.error("拒绝访问");
        break;
      case 404:
        message.error("请求资源不存在");
        break;
      case 500:
        message.error("服务器内部错误");
        break;
      default:
        message.error("网络错误: " + errorMessage);
    }

    return Promise.reject(error);
  }

  // 取消请求
  public cancelRequest(requestKey: string, message?: string): void {
    const source = this.cancelTokens.get(requestKey);
    if (source) {
      source.cancel(message);
      this.cancelTokens.delete(requestKey);
    }
  }

  // 取消所有请求
  public cancelAllRequests(): void {
    this.cancelTokens.forEach((source) => {
      source.cancel("取消所有请求");
    });
    this.cancelTokens.clear();
  }

  // 核心请求方法
  public async request<T = any>({
    url,
    method,
    data,
    params,
    headers,
    timeout,
    cancelToken,
  }: IRequestOptions): Promise<IResponse<T>> {
    const response = await this.instance.request<T>({
      url,
      method,
      data,
      params,
      headers,
      timeout,
      cancelToken: cancelToken?.token,
    });

    return {
      code: response.status,
      message: response.statusText,
      data: response.data,
    };
  }

  // ==================== 便捷方法 ====================
  public get<T = any>(
    url: string,
    params?: any,
    options?: Omit<IRequestOptions, "url" | "method" | "params">
  ): Promise<IResponse<T>> {
    return this.request<T>({ url, method: "GET", params, ...options });
  }

  public post<T = any>(
    url: string,
    data?: any,
    options?: Omit<IRequestOptions, "url" | "method" | "data">
  ): Promise<IResponse<T>> {
    return this.request<T>({ url, method: "POST", data, ...options });
  }

  public put<T = any>(
    url: string,
    data?: any,
    options?: Omit<IRequestOptions, "url" | "method" | "data">
  ): Promise<IResponse<T>> {
    return this.request<T>({ url, method: "PUT", data, ...options });
  }

  public delete<T = any>(
    url: string,
    params?: any,
    options?: Omit<IRequestOptions, "url" | "method" | "params">
  ): Promise<IResponse<T>> {
    return this.request<T>({ url, method: "DELETE", params, ...options });
  }

  public patch<T = any>(
    url: string,
    data?: any,
    options?: Omit<IRequestOptions, "url" | "method" | "data">
  ): Promise<IResponse<T>> {
    return this.request<T>({ url, method: "PATCH", data, ...options });
  }

  // 上传文件
  public upload<T = any>(
    url: string,
    file: File,
    onUploadProgress?: (progressEvent: any) => void
  ): Promise<IResponse<T>> {
    const formData = new FormData();
    formData.append("file", file);

    return this.request<T>({
      url,
      method: "POST",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  // 下载文件
  public download(url: string, fileName?: string): Promise<void> {
    return this.instance.get(url, { responseType: "blob" }).then((response) => {
      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName || "download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    });
  }
}

// 创建全局实例（可配置基础URL）
const http = new HttpClient(import.meta.env.VITE_API_BASE_URL);

// 导出类和实例
export { HttpClient, http };
export default http;
