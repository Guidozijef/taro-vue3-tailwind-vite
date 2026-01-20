# HTTP请求封装

这个模块封装了Taro.request，提供了更便捷的HTTP请求方法，包含了请求/响应拦截、错误处理、loading状态等功能。

## 基本用法

### 导入

```typescript
// 导入请求工具
import request from '@/utils/request';

// 如果需要监听全局loading状态
import { loading } from '@/utils/request';
```

### 基础请求方法

```typescript
// GET请求
request.get<ResponseType>(url, params, options);

// POST请求
request.post<ResponseType>(url, data, options);

// PUT请求
request.put<ResponseType>(url, data, options);

// DELETE请求
request.delete<ResponseType>(url, data, options);

// 通用请求方法
request.request<ResponseType>({
  url: '/api/endpoint',
  method: 'GET',
  params: { page: 1 },
  // 其他选项...
});
```

### 请求选项

```typescript
interface RequestOptions {
  url: string;                           // 请求地址
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'; // 请求方法
  data?: any;                            // 请求体数据
  params?: Record<string, any>;          // URL参数
  header?: Record<string, string>;       // 请求头
  timeout?: number;                      // 超时时间
  baseURL?: string;                      // 基础URL
  showLoading?: boolean;                 // 是否显示loading
}
```

## 高级用法

### 自定义请求头

```typescript
request.get('/api/data', null, {
  header: {
    'Custom-Header': 'value'
  }
});
```

### 修改基础URL

```typescript
request.post('/api/data', { id: 1 }, {
  baseURL: 'https://other-api.example.com'
});
```

### 禁用自动loading

```typescript
request.get('/api/data', null, {
  showLoading: false
});
```

## 配置说明

可以在`request.ts`文件中修改以下配置：

- `BASE_URL`: 默认API基础URL
- `TIMEOUT`: 默认请求超时时间
- 请求拦截器: 可以在`requestInterceptor`函数中添加全局请求处理逻辑
- 响应拦截器: 可以在`responseInterceptor`函数中添加全局响应处理逻辑
- 错误处理: 可以在`handleHttpError`函数中自定义错误处理逻辑

## 最佳实践

推荐使用API服务层统一管理API请求，而不是在页面中直接使用request：

1. 在`src/api`目录下按模块创建API服务
2. 在页面中导入并使用API服务

示例:
```typescript
// src/api/user.ts
import request from '@/utils/request';

export const userApi = {
  login: (data) => request.post('/user/login', data),
  getUserInfo: () => request.get('/user/info')
};

// 页面中使用
import { userApi } from '@/api/user';

const login = async () => {
  const res = await userApi.login({ username: 'test', password: '123456' });
  console.log(res);
};