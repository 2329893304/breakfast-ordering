# 🍳 元气早餐点餐系统

一个全栈早餐在线点餐 Web 应用，前后端分离架构。

## 技术栈

| 层面 | 技术 |
|------|------|
| 前端 | Vite + React 18 + TypeScript + Tailwind CSS |
| 后端 | Node.js + Express + TypeScript |
| 数据库 | SQLite (better-sqlite3) |
| 认证 | JWT + bcryptjs |

## 快速开始

```bash
# 1. 安装所有依赖
npm run install:all

# 2. 一键启动前后端
npm run dev
```

- 前端：http://localhost:5173
- 后端：http://localhost:3001

## 默认管理员账号

- 用户名：`admin`
- 密码：`admin123`

## 项目结构

```
breakfast-ordering/
├── client/                 # React 前端
│   └── src/
│       ├── components/     # 共享组件
│       ├── contexts/       # React Context (Auth, Cart, Toast)
│       ├── pages/          # 页面组件
│       ├── services/       # API 请求
│       └── types/          # TypeScript 类型
├── server/                 # Express 后端
│   └── src/
│       ├── db/             # 数据库初始化 + 种子数据
│       ├── middleware/      # JWT 认证中间件
│       └── routes/         # API 路由
└── package.json            # 根配置（一键启动脚本）
```

## 页面路由

| 路径 | 说明 |
|------|------|
| / | 首页 |
| /menu | 菜单浏览 |
| /login | 登录 |
| /register | 注册 |
| /cart | 购物车 |
| /checkout | 确认下单 |
| /orders | 我的订单 |
| /admin/orders | 管理员订单管理 |

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/register | 注册 |
| POST | /api/auth/login | 登录 |
| GET | /api/products | 餐品列表 |
| GET | /api/products/:id | 餐品详情 |
| POST | /api/orders | 创建订单 |
| GET | /api/orders | 我的订单 |
| GET | /api/orders/admin | 管理端订单 |
| PATCH | /api/orders/:id/status | 更新订单状态 |
