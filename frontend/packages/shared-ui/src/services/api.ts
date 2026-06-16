import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import type { ApiResponse } from '../types';

const TOKEN_KEY = 'childcare_token';

const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
};

const setToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
  }
};

const clearToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
  }
};

const createRequestConfig = (config?: AxiosRequestConfig): AxiosRequestConfig => {
  return {
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
    ...config,
  };
};

class HttpClient {
  private instance: AxiosInstance;

  constructor(baseURL: string = '/api/v1') {
    this.instance = axios.create(createRequestConfig({ baseURL }));
    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = getToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        const { data } = response;
        if (data && typeof data === 'object' && 'code' in data) {
          if (data.code === 0 || data.code === 200) {
            return response;
          }
          if (data.code === 401) {
            clearToken();
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('auth:logout'));
            }
          }
          return Promise.reject(new Error(data.message || '请求失败'));
        }
        return response;
      },
      (error) => {
        if (error.response) {
          const { status, data } = error.response;
          if (status === 401) {
            clearToken();
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('auth:logout'));
            }
          }
          const message =
            data?.message ||
            (status === 404 ? '资源不存在' : status === 500 ? '服务器错误' : error.message);
          return Promise.reject(new Error(message));
        }
        if (error.request) {
          return Promise.reject(new Error('网络错误，请检查网络连接'));
        }
        return Promise.reject(error);
      }
    );
  }

  public getInstance(): AxiosInstance {
    return this.instance;
  }

  public async request<T = unknown>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.request<ApiResponse<T>>(config);
    return response.data;
  }

  public async get<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'GET', url });
  }

  public async post<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'POST', url, data });
  }

  public async put<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'PUT', url, data });
  }

  public async delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'DELETE', url });
  }

  public async patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'PATCH', url, data });
  }

  public setBaseURL(baseURL: string): void {
    this.instance.defaults.baseURL = baseURL;
  }

  public setAuthToken(token: string): void {
    setToken(token);
  }

  public clearAuthToken(): void {
    clearToken();
  }

  public getAuthToken(): string | null {
    return getToken();
  }
}

export const httpClient = new HttpClient();

export const api = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    httpClient.get<T>(url, config),
  post: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    httpClient.post<T>(url, data, config),
  put: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    httpClient.put<T>(url, data, config),
  delete: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
    httpClient.delete<T>(url, config),
  patch: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    httpClient.patch<T>(url, data, config),
  setBaseURL: (baseURL: string) => httpClient.setBaseURL(baseURL),
  setToken: (token: string) => httpClient.setAuthToken(token),
  clearToken: () => httpClient.clearAuthToken(),
  getToken: () => httpClient.getAuthToken(),
  getInstance: () => httpClient.getInstance(),
};

export default api;
