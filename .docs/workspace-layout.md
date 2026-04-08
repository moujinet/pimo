# Workspace Layout

## 顶层结构

```
pimo/
├── .docs/                  # 项目文档
├── apps/                   # 应用目录
│   └── web/                # Web 前端应用
├── packages/               # 共享包目录 (预留)
├── package.json            # 根 package.json (workspaces + catalogs)
├── tsconfig.base.json      # 共享 TypeScript 配置
├── turbo.json              # Turborepo 任务配置
├── bun.lock                # Bun 锁文件
└── README.md
```

## Workspace 配置

```
workspaces:
  - apps/*          # 应用
  - packages/*      # 共享包
```

## apps/web — Web 前端应用

```
apps/web/
├── public/                     # 静态资源
├── src/
│   ├── components/             # 组件
│   │   ├── ui/                 # shadcn/ui 基础组件
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── collapsible.tsx
│   │   │   ├── command.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── emoji-picker.tsx
│   │   │   ├── empty.tsx
│   │   │   ├── field.tsx
│   │   │   ├── input-group.tsx
│   │   │   ├── input.tsx
│   │   │   ├── item.tsx
│   │   │   ├── kbd.tsx
│   │   │   ├── label.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── sonner.tsx
│   │   │   ├── textarea.tsx
│   │   │   └── tooltip.tsx
│   │   ├── article/            # 文章相关组件
│   │   ├── attachment/         # 附件相关组件
│   │   ├── codebase/           # 代码库相关组件
│   │   ├── command/            # 命令面板组件
│   │   ├── common/             # 通用组件
│   │   ├── compose/            # 编辑/创建组件
│   │   ├── emoji/              # Emoji 组件
│   │   ├── heatmap/            # 热力图组件
│   │   ├── media/              # 媒体组件
│   │   ├── memo/               # Memo 卡片组件
│   │   ├── nav/                # 导航组件
│   │   ├── settings/           # 设置组件
│   │   ├── statistic/          # 统计组件
│   │   ├── user/               # 用户组件
│   │   └── theme-provider.tsx  # 主题 Provider
│   ├── contracts/              # 类型定义与常量
│   │   ├── app.ts              # 应用常量 (名称/版本/commit)
│   │   └── defaults.ts         # 默认值
│   ├── hooks/                  # 自定义 Hooks
│   │   ├── use-emoji.ts
│   │   ├── use-kbd.ts
│   │   └── use-page-title.ts
│   ├── lib/                    # 工具函数
│   │   └── utils.ts
│   ├── routes/                 # 文件路由 (TanStack Router)
│   │   ├── __root.tsx          # 根路由
│   │   ├── _timeline.tsx       # 时间线布局
│   │   ├── _timeline/          # 时间线子路由
│   │   ├── graph.tsx           # 图谱页
│   │   ├── insights.tsx        # 洞察页
│   │   ├── settings.tsx        # 设置布局
│   │   └── settings/           # 设置子页面
│   ├── stores/                 # Zustand 状态
│   │   └── layout.ts
│   ├── styles/                 # 样式文件
│   │   ├── global.css          # 全局样式 + Tailwind 入口
│   │   ├── components.css      # 组件样式
│   │   ├── themes.css          # 主题变量
│   │   └── typography.css      # 排版样式
│   ├── env.ts                  # 环境检测
│   ├── main.tsx                # 应用入口
│   ├── router.ts               # 路由配置
│   ├── routeTree.gen.ts        # 自动生成的路由树
│   └── shims.d.ts              # 类型补丁
├── components.json             # shadcn/ui 配置
├── index.html                  # HTML 入口
├── package.json
├── tsconfig.json
├── turbo.jsonc
└── vite.config.ts              # Vite 配置
```

## packages/ — 共享包 (预留)

当前为空目录，用于未来抽取可复用逻辑/组件为独立共享包。

## 路径别名

`apps/web` 使用 `~/*` 作为 `src/*` 的路径别名：

```json
{
  "paths": {
    "~/*": ["./src/*"]
  }
}
```

使用示例：`import { cn } from "~/lib/utils"`
