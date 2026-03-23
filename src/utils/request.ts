import axios, { AxiosRequestConfig } from "axios";
import { message } from "antd";

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

const instance = axios.create({
  timeout: 10000,
});

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    message.error(error.message || "请求失败");
    return Promise.reject(error);
  }
);

export async function request<T = any>(
  config: AxiosRequestConfig
): Promise<ApiResponse<T>> {
  const response = await instance.request<T>(config);
  return {
    code: response.status,
    message: response.statusText,
    data: response.data,
  };
}

export default instance;
