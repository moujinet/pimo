# Architecture

## 概述

Pimo 是一个基于 React 的 Web 应用，用于快速记录和组织信息。用户记录的链接会被即时解析，并根据不同内容生成信息卡片。

## 技术栈

| 层级      | 技术                                         |
|-----------|----------------------------------------------|
| 运行时    | Bun 1.3+ / Node 24+                          |
| 语言      | TypeScript 6                                 |
| 框架      | React 19                                     |
| 构建      | Vite 8 + Rolldown Babel                      |
| 编译器    | React Compiler (babel-plugin-react-compiler) |
| 路由      | TanStack Router                              |
| 数据请求  | TanStack Query                               |
| 表单      | TanStack Form                                |
| 状态管理  | Zustand                                      |
| 样式      | Tailwind CSS 4                               |
| UI 组件   | shadcn/ui (Radix UI)                         |
| 校验      | Zod 4                                        |
| 动画      | Motion                                       |
| Monorepo  | Bun Workspaces + Turborepo                   |
| 代码质量  | oxlint + oxfmt                               |
| Git Hooks | simple-git-hooks + lint-staged               |

## 架构分层

```
┌─────────────────────────────────────┐
│            Routes (页面)             │
│  __root / _timeline / graph / ...   │
├─────────────────────────────────────┤
│          Components (组件)           │
│  article / memo / compose / nav ... │
├──────────┬──────────────────────────┤
│  Hooks   │    Stores (Zustand)      │
├──────────┴──────────────────────────┤
│       Contracts / Lib (类型/工具)    │
├─────────────────────────────────────┤
│       UI 基础组件 (shadcn/ui)        │
└─────────────────────────────────────┘
```

## 路由结构

- `/` — 时间线 (`_timeline` layout)
- `/graph` — 图谱
- `/insights` — 洞察
- `/settings` — 设置
  - `/settings/general` — 通用设置
  - `/settings/about` — 关于

路由使用 TanStack Router 的文件路由 (file-based routing)，路由树由 `@tanstack/router-plugin/vite` 自动生成到 `routeTree.gen.ts`。

## 环境变量注入

Vite 构建时通过 `simple-git` 读取 Git 信息，注入以下变量：

- `import.meta.env.APP_VERSION` — 包版本号
- `import.meta.env.APP_COMMIT` — 完整 commit hash
- `import.meta.env.APP_COMMIT_SHORT` — 短 commit hash (7 位)
- `import.meta.env.APP_COMMIT_TIME` — commit 时间

## Electron 支持

`main.tsx` 根据 `isElectron` 标识切换路由 history 模式：
- Web: `createBrowserHistory()`
- Electron: `createHashHistory()`

当前 `isElectron` 硬编码为 `false`，为后续 Electron 集成预留。

## 依赖管理

使用 Bun Workspaces 的 **catalogs** 机制统一管理依赖版本，按用途分组：

- `build` — 构建工具链 (turbo, typescript, vite, vitest, oxlint...)
- `prod` — 运行时依赖 (react, tanstack, zustand...)
- `dev` — 开发依赖 (tailwindcss, shadcn, babel...)
- `assets` — 字体和图标 (fontsource, remixicon, lucide)
- `types` — 类型定义 (@types/*)

子包通过 `"catalog:prod"` 等语法引用，确保版本一致。
