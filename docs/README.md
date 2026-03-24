# React Template Admin 使用文档

一个轻量级 React 18 后端管理模板，开箱即用，提供丰富的组件和工具。

## 目录

- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [核心功能](#核心功能)
- [配置说明](#配置说明)
- [模块使用指南](#模块使用指南)
  - [状态管理 (Stores)](#状态管理-stores)
  - [HTTP 请求 (Request)](#http请求-request)
  - [路由配置 (Router)](#路由配置-router)
  - [布局组件 (Layout)](#布局组件-layout)
- [页面开发指南](#页面开发指南)
- [常见问题](#常见问题)

---

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
# 或
pnpm install
# 或
yarn install
```

### 启动开发服务器

```bash
npm start
# 或
pnpm start
# 或
yarn start
```

访问 http://localhost:5173 即可预览项目。

### 构建生产版本

```bash
npm run build
# 或
pnpm run build
# 或
yarn build
```

### 预览生产构建

```bash
npm run preview
# 或
pnpm run preview
# 或
yarn preview
```

---

## 项目结构

```
react-template-admin/
├── src/
│   ├── components/         # 通用组件
│   │   ├── ErrorPage/      # 错误页面
│   │   └── NoAuthPage/     # 无权限页面
│   ├── config/
│   │   └── router.tsx      # 路由配置
│   ├── layout/             # 布局组件
│   │   ├── components/     # 布局子组件
│   │   ├── index.tsx       # 布局入口
│   │   └── index.module.scss
│   ├── pages/              # 页面组件
│   │   ├── Dashboard/      # 仪表盘
│   │   ├── FormPage/       # 表单页
│   │   ├── TablePage/      # 列表页
│   │   ├── DetailPage/     # 详情页
│   │   ├── AccountPage/    # 个人页
│   │   └── index.ts
│   ├── services/           # API 服务
│   ├── stores/             # 状态管理
│   │   ├── index.ts        # 统一导出
│   │   ├── global.ts       # 全局状态
│   │   └── login.ts        # 登录状态
│   ├── utils/              # 工具函数
│   │   ├── func.ts         # 通用函数
│   │   └── request.ts      # HTTP 请求工具
│   ├── App.tsx             # 应用入口组件
│   ├── index.tsx           # 应用入口
│   └── index.css           # 全局样式
├── .env.development        # 开发环境变量
├── .env.production         # 生产环境变量
├── vite.config.ts          # Vite 配置
├── tsconfig.json           # TypeScript 配置
└── package.json            # 依赖配置
```

---

## 核心功能

### 1. 技术栈

- **React 18** - 最新版 React，支持并发特性
- **TypeScript** - 类型安全
- **Vite** - 极速构建工具
- **Ant Design 5** - 企业级 UI 组件库
- **Ant Design Pro Components** - 高级业务组件
- **Zustand** - 轻量级状态管理
- **React Router 6** - 声明式路由
- **Axios** - HTTP 客户端

### 2. 预置页面

- **仪表盘 (Dashboard)** - 数据统计和图表展示
- **表单页 (FormPage)** - 复杂表单示例
- **列表页 (TablePage)** - 高级表格展示
- **详情页 (DetailPage)** - 详情信息展示
- **个人页 (AccountPage)**
  - 个人中心 (AccountCenter)
  - 个人设置 (AccountSettings)

---

## 配置说明

### 环境变量配置

在项目根目录创建 `.env.development` 或 `.env.production` 文件：

```env
# API 基础地址
VITE_API_BASE_URL=http://api.example.com

# 应用标题
VITE_APP_TITLE=React Template Admin

# 是否开启调试
VITE_DEBUG=true
```

### Vite 配置 (vite.config.ts)

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@pages": resolve(__dirname, "src", "pages"),
      "@components": resolve(__dirname, "src", "components"),
      "@stores": resolve(__dirname, "src", "stores"),
      "@services": resolve(__dirname, "src", "services"),
      "@utils": resolve(__dirname, "src", "utils"),
    },
  },
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // 配置代理
      "/api": {
        target: "http://api.example.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
```

### 主题配置

在 `src/App.tsx` 中配置 Ant Design 主题：

```typescript
<ConfigProvider
  locale={zhCN}
  theme={{
    token: {
      colorPrimary: "#247fff", // 主色调
      borderRadius: 6, // 圆角大小
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
  }}
>
  {/* 应用内容 */}
</ConfigProvider>
```

---

## 模块使用指南

### 状态管理 (Stores)

使用 Zustand 进行状态管理，已预置两个核心 store：

#### 1. 全局状态 (useGlobalStore)

管理全局配置，如主题色等。

```typescript
import { useGlobalStore } from "@stores/index";

// 使用
const App = () => {
  const { primaryColor, setColor } = useGlobalStore();

  return (
    <div>
      <p>当前主题色: {primaryColor}</p>
      <button onClick={() => setColor("#1890ff")}>更换主题色</button>
    </div>
  );
};
```

#### 2. 登录状态 (useLoginStore)

管理用户登录状态和信息。

```typescript
import { useLoginStore } from "@stores/index";

// 使用
const Login = () => {
  const { userInfo, setUserInfo, logout } = useLoginStore();

  const handleLogin = async () => {
    const userData = await api.login();
    setUserInfo(userData);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div>
      {userInfo ? (
        <button onClick={handleLogout}>退出登录</button>
      ) : (
        <button onClick={handleLogin}>登录</button>
      )}
    </div>
  );
};
```

### HTTP 请求 (Request)

封装了 Axios，提供便捷的 HTTP 请求方法。

#### 基础使用

```typescript
import http from "@utils/request";

// GET 请求
const fetchData = async () => {
  const response = await http.get("/api/data", {
    page: 1,
    pageSize: 10,
  });
  console.log(response.data);
};

// POST 请求
const createData = async (data: any) => {
  const response = await http.post("/api/data", data);
  console.log(response.data);
};

// PUT 请求
const updateData = async (id: string, data: any) => {
  const response = await http.put(`/api/data/${id}`, data);
  console.log(response.data);
};

// DELETE 请求
const deleteData = async (id: string) => {
  const response = await http.delete(`/api/data/${id}`);
  console.log(response.data);
};
```

#### 文件上传下载

```typescript
// 上传文件
const uploadFile = async (file: File) => {
  const response = await http.upload("/api/upload", file);
  console.log("上传成功", response.data);
};

// 下载文件
const downloadFile = async () => {
  await http.download("/api/download/file.pdf", "文件名.pdf");
};
```

#### 取消请求

```typescript
import axios from "axios";

const CancelToken = axios.CancelToken;
const source = CancelToken.source();

const fetchData = async () => {
  try {
    const response = await http.get("/api/data", null, {
      cancelToken: source,
    });
  } catch (error) {
    if (axios.isCancel(error)) {
      console.log("请求已取消");
    }
  }
};

// 取消请求
source.cancel("用户取消了请求");
```

### 路由配置 (Router)

路由配置文件位于 `src/config/router.tsx`。

#### 配置新路由

```typescript
import { lazy } from "react";
import { NewPageOutlined } from "@ant-design/icons";

// 懒加载组件
const NewPage = lazy(() => import("../pages/NewPage"));

// 在 routes 数组中添加
const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      {
        children: [
          // ... 其他路由
          {
            path: "new-page",
            title: "新页面",
            icon: <NewPageOutlined />,
            element: <NewPage />,
          },
        ],
      },
    ],
  },
];
```

#### 嵌套路由

```typescript
{
  path: "parent",
  title: "父菜单",
  icon: <FolderOutlined />,
  children: [
    {
      path: "/parent/child1",
      title: "子菜单1",
      element: <Child1 />,
    },
    {
      path: "/parent/child2",
      title: "子菜单2",
      element: <Child2 />,
    },
  ],
}
```

### 布局组件 (Layout)

布局组件位于 `src/layout/index.tsx`，提供了：

- 左侧侧边栏（可折叠）
- 顶部头部（含用户信息和设置）
- 内容区域
- 底部版权信息

#### 响应式布局

侧边栏在大屏幕上可折叠，在小屏幕上自动隐藏：

```typescript
<Sider
  collapsible
  collapsed={collapsed}
  onCollapse={setCollapsed}
  breakpoint="lg" // 在 lg 断点以下自动隐藏
  collapsedWidth="0" // 隐藏时宽度为0
>
  {/* 菜单内容 */}
</Sider>
```

---

## 页面开发指南

### 创建新页面

1. 在 `src/pages/` 下创建新页面组件，如 `NewPage/index.tsx`：

```typescript
import React from "react";
import { ProCard } from "@ant-design/pro-components";
import { Card, Button } from "antd";

const NewPage: React.FC = () => {
  return (
    <ProCard layout="center">
      <Card title="新页面">
        <p>这是一个新页面</p>
        <Button type="primary">点击按钮</Button>
      </Card>
    </ProCard>
  );
};

export default NewPage;
```

2. 在路由配置中添加新路由（见上文路由配置）。

### 使用 Pro Components

项目已集成 Ant Design Pro Components，可快速构建复杂页面：

```typescript
import {
  ProTable,
  ProForm,
  ProFormText,
  ProFormSelect,
  ProCard,
  StatisticCard,
} from "@ant-design/pro-components";

// ProTable 示例
<ProTable
  columns={columns}
  request={async (params) => {
    const data = await api.getList(params);
    return { data: data.list, total: data.total, success: true };
  }}
  rowKey="id"
  search={{ labelWidth: "auto" }}
  headerTitle="数据列表"
  toolBarRender={() => [<Button type="primary">新建</Button>]}
/>;

// ProForm 示例
<ProForm
  onFinish={async (values) => {
    await api.submit(values);
    message.success("提交成功");
  }}
>
  <ProFormText name="name" label="名称" required />
  <ProFormSelect
    name="status"
    label="状态"
    options={[
      { value: "active", label: "激活" },
      { value: "inactive", label: "禁用" },
    ]}
  />
</ProForm>;
```

---

## 常见问题

### 1. 如何修改默认主题色？

在 `src/stores/index.ts` 中修改默认值：

```typescript
const useGlobalStore = create<GlobalState>()(
  persist(
    (set) => ({
      primaryColor: "#247fff", // 修改这个默认值
      setColor: (color) => set({ primaryColor: color }),
    }),
    {
      name: "primaryColor",
    }
  )
);
```

或在页面中使用 `setColor` 方法动态修改。

### 2. 如何配置 API 代理？

在 `vite.config.ts` 中配置 server.proxy：

```typescript
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://your-api-server.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
```

### 3. 如何添加认证 Token？

在 `src/utils/request.ts` 的请求拦截器中配置：

```typescript
private handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}
```

### 4. 如何添加新的状态管理？

在 `src/stores/index.ts` 中添加新的 store：

```typescript
// 新状态接口
interface AppState {
  count: number;
  increment: () => void;
  decrement: () => void;
}

// 创建 store
const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
    }),
    {
      name: "appStore",
    }
  )
);

// 导出
export { useGlobalStore, useLoginStore, useAppStore };
```

### 5. 构建时出现类型错误怎么办？

运行类型检查命令：

```bash
npx tsc --noEmit
```

检查并修复 TypeScript 类型错误。

---

## 更新日志

### v1.0.0

- 初始化项目，基础框架搭建
- 集成 Ant Design 5 和 Pro Components
- 集成 Zustand 状态管理
- 预置 Dashboard、Form、Table、Detail、Account 页面

### v1.1.0 (重构版本)

- 重构详情页面样式，添加统计卡片、时间线、商品展示等
- 统一状态管理，简化 store 使用
- 优化 HTTP 请求工具类，添加便捷方法和文件上传下载
- 重构 Layout 组件，优化菜单和路由处理逻辑
- 增加详细使用文档
