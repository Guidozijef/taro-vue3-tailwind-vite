import { ref } from "vue";
import Taro from "@tarojs/taro";
import {
  getStorageSync,
  request,
  showLoading,
  hideLoading,
  showToast,
} from "@tarojs/taro";
// 类型定义
declare namespace UniApp {
  interface RequestSuccessCallbackResult {
    data: any;
    statusCode: number;
    header: any;
    cookies: string[];
  }
}

// 基础配置
const BASE_URL = "http://120.232.252.116:5053"; // 替换为实际的API地址
const TIMEOUT = 20000; // 超时时间，单位ms

// 请求状态
export const loading = ref(false);

// 请求配置接口
interface RequestOptions {
  url: string;
  method?: "GET" | "POST" | "PUT" | "DELETE";
  data?: any;
  params?: Record<string, any>;
  header?: Record<string, string>;
  timeout?: number;
  baseURL?: string;
  showLoading?: boolean;
}

// 响应接口
interface ResponseData<T = any> {
  code: number;
  data: T;
  msg: string;
}

/**
 * 处理请求URL
 * @param options 请求配置
 * @returns 完整URL
 */
function handleUrl(options: RequestOptions): string {
  const { url, params, baseURL = BASE_URL } = options;
  let fullUrl = url.startsWith("http") ? url : `${baseURL}${url}`;

  // 处理GET请求参数
  if (params) {
    const queryString = Object.entries(params)
      .map(
        ([key, value]) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
      )
      .join("&");

    fullUrl += (fullUrl.includes("?") ? "&" : "?") + queryString;
  }

  return fullUrl;
}

/**
 * 请求拦截器
 * @param options 请求配置
 * @returns 处理后的请求配置
 */
function requestInterceptor(options: RequestOptions): RequestOptions {
  // 这里可以添加token等通用header
  const token = getStorageSync("token");
  if (token) {
    options.header = {
      ...options.header,
      Authorization: `Bearer ${token}`,
    };
  }

  // 添加其他通用header
  options.header = {
    "Content-Type": "application/json",
    ...options.header,
  };

  return options;
}

/**
 * 响应拦截器
 * @param response 响应数据
 * @returns 处理后的响应数据
 */
function responseInterceptor<T>(
  response: UniApp.RequestSuccessCallbackResult
): Promise<T> {
  console.log("response", response);

  const { statusCode, data } = response;

  // 请求成功
  if (statusCode >= 200 && statusCode < 300) {
    const responseData = data as ResponseData<T>;

    // 业务状态码处理
    if (responseData.code === 0 || responseData.code === 200) {
      return Promise.resolve(responseData.data);
    } else {
      // 业务错误
      showToast({
        title: responseData.msg || "请求失败",
        icon: "none",
      });
      return Promise.reject(responseData);
    }
  }

  // HTTP错误状态码处理
  handleHttpError(statusCode);
  return Promise.reject(response);
}

/**
 * 处理HTTP错误
 * @param statusCode HTTP状态码
 */
function handleHttpError(statusCode: number): void {
  let message = "未知错误";

  switch (statusCode) {
    case 400:
      message = "请求参数错误";
      break;
    case 401:
      message = "未授权，请重新登录";
      // 可以在这里处理登录过期逻辑
      Taro.navigateTo({ url: "/pages/login/index" });
      break;
    case 403:
      message = "拒绝访问";
      break;
    case 404:
      message = "请求的资源不存在";
      break;
    case 500:
      message = "服务器内部错误";
      break;
    default:
      message = `请求失败(${statusCode})`;
  }

  showToast({
    title: message,
    icon: "none",
  });
}

/**
 * 发起请求的核心函数
 * @param options 请求配置
 * @returns Promise
 */
function myRequest<T = any>(options: RequestOptions): Promise<T> {
  // 应用请求拦截器
  options = requestInterceptor(options);
  // 处理loading
  if (options.showLoading !== false) {
    loading.value = true;
    showLoading({ title: "加载中..." });
  }

  return new Promise<T>((resolve, reject) => {
    request({
      url: handleUrl(options),
      method: options.method || "GET",
      data: options.data,
      header: options.header,
      timeout: options.timeout || TIMEOUT,
      success: (res) => {
        try {
          responseInterceptor<T>(res).then(resolve).catch(reject);
        } catch (error) {
          reject(error);
        }
      },
      fail: (err) => {
        showToast({
          title: "网络异常，请检查网络连接",
          icon: "none",
        });
        reject(err);
      },
      complete: () => {
        if (options.showLoading !== false) {
          loading.value = false;
          hideLoading();
        }
      },
    });
  });
}

// 导出请求方法
export default {
  get<T = any>(
    url: string,
    params?: Record<string, any>,
    options?: Omit<RequestOptions, "url" | "method" | "params">
  ): Promise<T> {
    return myRequest<T>({
      url,
      method: "GET",
      params,
      ...options,
    });
  },

  post<T = any>(
    url: string,
    data?: any,
    options?: Omit<RequestOptions, "url" | "method" | "data">
  ): Promise<T> {
    return myRequest<T>({
      url,
      method: "POST",
      data,
      ...options,
    });
  },

  put<T = any>(
    url: string,
    data?: any,
    options?: Omit<RequestOptions, "url" | "method" | "data">
  ): Promise<T> {
    return myRequest<T>({
      url,
      method: "PUT",
      data,
      ...options,
    });
  },

  delete<T = any>(
    url: string,
    data?: any,
    options?: Omit<RequestOptions, "url" | "method" | "data">
  ): Promise<T> {
    return myRequest<T>({
      url,
      method: "DELETE",
      data,
      ...options,
    });
  },
};
