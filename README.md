# Vue Template Admin

一个轻量级 Vue3 后端管理模板，旨在快速搭建后端管理系统，包含基础功能不做过度封装，快速扩展。

## 技术栈

- **框架**: Vue 3.4 + TypeScript 5.4
- **构建工具**: Vite 5
- **UI 组件库**: Element Plus 2.6
- **状态管理**: Pinia 2.1
- **路由**: Vue Router 4.3
- **HTTP 客户端**: Axios
- **工具库**: VueUse、Lodash-ES
- **国际化**: Vue I18n
- **测试**: Vitest + Vue Test Utils

## 目录结构

```
src/
├── @types/          # 全局类型定义
├── assets/          # 静态资源
├── components/      # 全局组件
├── composables/     # 组合式函数
├── config/          # 路由/权限配置
├── layouts/         # 布局组件
├── pages/           # 业务页面
├── services/        # API 服务层
├── store/           # Pinia 状态
├── styles/          # 全局样式
└── utils/           # 工具函数
```

## 功能特性

### 用户认证

- Pinia 管理用户状态，持久化存储 Token
- 路由守卫实现权限跳转
- 支持账号密码和手机号登录

### 权限控制

- 简单角色权限控制
- 自定义指令 `v-permission` 控制按钮级权限

### 数据交互

- Axios 封装统一拦截请求/响应
- 表格数据支持分页、搜索、排序

### 布局

- 响应式侧边栏布局
- 可折叠菜单
- 主题色切换

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 运行测试
npm run test

# 代码检查
npm run lint
```

## 测试账号

- 管理员: admin / 123456
- 普通用户: user / 123456

## 浏览器支持

| Chrome | Firefox | Safari | Edge   |
| ------ | ------- | ------ | ------ |
| last 2 | last 2  | last 2 | last 2 |

## License

[MIT](LICENSE)
