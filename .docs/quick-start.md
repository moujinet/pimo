# Quick Start

## 环境要求

| 工具    | 版本       |
|---------|------------|
| Bun     | >= 1.3.11  |
| Node.js | >= 24.14.1 |

## 安装

```bash
# 克隆仓库
git clone https://github.com/moujinet/pimo.git
cd pimo

# 安装依赖
bun install
```

## 开发

```bash
# 启动 Web 应用开发服务器
bun run dev:web
```

Vite 开发服务器默认运行在 `http://localhost:5173`。

## 构建

```bash
# 构建所有应用
bun run build
```

构建产物输出到各应用的 `dist/` 目录。

## 代码检查

```bash
# Lint 检查
bun run lint

# 格式化代码
bun run format

# 仅检查格式 (不修改)
bun run format:check
```

## Git Hooks

项目使用 `simple-git-hooks` + `lint-staged` 自动在 commit 前执行：

- 对 `*.tsx`, `*.ts`, `*.json`, `*.jsonc` 文件运行 `oxlint --fix` 和 `oxfmt`
- 对 `*.css` 文件运行 `oxfmt`

首次安装依赖后自动配置，无需手动设置。

## 添加 UI 组件

项目使用 shadcn/ui，添加新组件：

```bash
cd apps/web
bunx --bun shadcn@latest add <component-name>
```

## 目录约定

- 组件放在 `apps/web/src/components/` 下，按功能分目录
- 页面路由放在 `apps/web/src/routes/` 下 (文件路由)
- 自定义 Hooks 放在 `apps/web/src/hooks/`
- 状态管理放在 `apps/web/src/stores/`
- 类型/常量放在 `apps/web/src/contracts/`
- 工具函数放在 `apps/web/src/lib/`
