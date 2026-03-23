<p align="center">
   <a>
      <img src="./logo.png"/>
   </a>
</p>

<h1 align="center">React Template Admin</h1>

<p align="center">
  一个轻量级 React 18 后端管理模板，开箱即用，快速搭建企业级后台管理系统
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18.2.0-blue" alt="React"></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-4.3.3-646CFF" alt="Vite"></a>
  <a href="https://ant.design/"><img src="https://img.shields.io/badge/Ant%20Design-5.4.2-1890FF" alt="Ant Design"></a>
  <a href="https://github.com/pmndrs/zustand"><img src="https://img.shields.io/badge/Zustand-4.3.7-FF9900" alt="Zustand"></a>
</p>

---

## ✨ 特性

- 🚀 **React 18** - 最新 React 版本，享受并发特性
- ⚡ **Vite 4** - 极速的开发体验和构建速度
- 🎨 **Ant Design 5** - 企业级 UI 设计语言和组件库
- 📦 **Zustand** - 轻量级状态管理，简单易用
- 🛡️ **TypeScript** - 类型安全，更好的开发体验
- 🔐 **路由鉴权** - 基于 React Router 6 的权限控制
- 🎭 **动态主题** - 支持自定义主题色
- 📱 **响应式布局** - 适配各种屏幕尺寸
- 🧪 **Mock 数据** - 内置 Faker.js 模拟数据
- 📝 **代码规范** - ESLint + Prettier + Husky

---

## 📦 安装

```bash
# 克隆项目
git clone https://github.com/panyushan-jade/react-template-admin.git

# 进入项目目录
cd react-template-admin

# 安装依赖（推荐使用 pnpm）
pnpm install

# 或 npm
npm install
```

---

## 🚀 使用

### 开发环境

```bash
# 启动开发服务器
pnpm start

# 或
npm run start
```

访问 http://localhost:5173

### 构建生产环境

```bash
# 构建生产包
pnpm build

# 或
npm run build
```

### 预览生产构建

```bash
# 启动预览服务器
pnpm preview

# 或
npm run preview
```

---

## 📁 项目结构

```
react-template-admin/
├── public/                     # 静态资源
│   ├── favicon.ico
│   └── ...
├── src/                        # 源代码
│   ├── components/             # 全局公共组件
│   │   ├── ErrorPage/          # 错误页面
│   │   └── NoAuthPage/         # 无权限页面
│   ├── config/                 # 全局配置
│   │   └── router.tsx          # 路由配置
│   ├── layout/                 # 布局组件
│   │   ├── components/         # 布局子组件
│   │   │   ├── Header.tsx      # 头部组件
│   │   │   ├── Login.tsx       # 登录页面
│   │   │   └── RightContent.tsx # 右侧内容
│   │   ├── index.tsx           # 主布局
│   │   └── index.module.scss   # 布局样式
│   ├── pages/                  # 页面组件
│   │   ├── AccountPage/        # 个人页
│   │   ├── Dashboard/          # 仪表盘
│   │   ├── DetailPage/         # 详情页
│   │   ├── FormPage/           # 表单页
│   │   └── TablePage/          # 列表页
│   ├── services/               # API 接口
│   │   └── table.ts
│   ├── stores/                 # 全局状态管理
│   │   ├── global.ts           # 全局状态
│   │   ├── login.ts            # 登录状态
│   │   └── index.ts            # 导出
│   ├── utils/                  # 工具函数
│   │   ├── func.ts             # 通用函数
│   │   └── request.ts          # HTTP 请求
│   ├── App.tsx                 # 应用入口
│   ├── global.d.ts             # 全局类型声明
│   ├── index.css               # 全局样式
│   └── index.tsx               # 应用挂载
├── .eslintrc.js                # ESLint 配置
├── .prettierrc.js              # Prettier 配置
├── index.html                  # HTML 模板
├── package.json
├── tsconfig.json               # TypeScript 配置
└── vite.config.ts              # Vite 配置
```

---

## 🔧 核心功能

### 1. 状态管理 (Zustand)

#### 登录状态

```typescript
import { useLoginStore } from "@stores/index";

// 获取用户信息
const { userInfo } = useLoginStore();

// 设置用户信息
const { setUserInfo } = useLoginStore();
setUserInfo({ username: "admin" });

// 退出登录
const { logout } = useLoginStore();
logout();
```

#### 全局状态

```typescript
import { useGlobalStore } from "@stores/index";

// 获取主题色
const { primaryColor } = useGlobalStore();

// 设置主题色
const { setColor } = useGlobalStore();
setColor("#1890ff");
```

### 2. HTTP 请求

```typescript
import { request } from "@utils/request";

// GET 请求
const response = await request({
  url: "/api/users",
  method: "GET",
  params: { page: 1, size: 10 },
});

// POST 请求
const response = await request({
  url: "/api/users",
  method: "POST",
  data: { name: "John" },
});
```

### 3. 路由配置

```typescript
// src/config/router.tsx
export const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        title: "Dashboard",
        icon: <DashboardOutlined />,
        element: <Dashboard />,
      },
      {
        path: "form",
        title: "表单页",
        icon: <EditOutlined />,
        element: <FormPage />,
      },
      // ... 更多路由
    ],
  },
];
```

### 4. 工具函数

```typescript
import { debounce, throttle, delay, formatDate } from "@utils/func";

// 防抖
const debouncedFn = debounce(() => console.log("debounced"), 300);

// 节流
const throttledFn = throttle(() => console.log("throttled"), 300);

// 延迟
await delay(1000); // 等待 1 秒

// 格式化日期
formatDate(new Date(), "YYYY-MM-DD"); // "2024-01-15"
```

---

## 🎨 自定义配置

### 修改主题色

在页面右上角点击皮肤图标，选择喜欢的颜色即可实时切换主题。

### 修改路由

编辑 `src/config/router.tsx` 文件，添加或修改路由配置：

```typescript
{
  path: "new-page",
  title: "新页面",
  icon: <NewIcon />,
  element: <NewPage />,
}
```

### 修改端口

编辑 `vite.config.ts`：

```typescript
export default defineConfig({
  server: {
    port: 3000,
  },
  // ...
});
```

---

## 📝 代码提交规范

项目使用 Commitizen 规范提交信息：

```bash
# 添加文件
git add .

# 提交（使用交互式提示）
pnpm cz

# 或
npm run cz
```

提交类型：

- ✨ **feat**: 新功能
- 🐛 **fix**: 修复 bug
- 📝 **docs**: 文档更新
- 💄 **style**: 代码格式调整
- ♻️ **refactor**: 重构
- ⚡ **perf**: 性能优化
- ✅ **test**: 测试相关
- 🔧 **chore**: 构建/工具相关

---

## 🛠️ 技术栈

| 技术         | 版本   | 说明      |
| ------------ | ------ | --------- |
| React        | 18.2.0 | UI 框架   |
| React Router | 6.10.0 | 路由管理  |
| Zustand      | 4.3.7  | 状态管理  |
| Vite         | 4.3.3  | 构建工具  |
| Ant Design   | 5.4.2  | UI 组件库 |
| Axios        | 1.3.6  | HTTP 请求 |
| TypeScript   | 4.9.5  | 类型系统  |
| Dayjs        | 1.11.7 | 日期处理  |
| Faker.js     | 8.0.1  | 模拟数据  |

---

## 📄 许可证

[MIT](LICENSE)

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

如果觉得项目不错，请给个 ⭐️ Star 支持一下！

---

<p align="center">Made with ❤️ by Jade</p>
