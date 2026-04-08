# Scripts

## 根目录脚本

在项目根目录下执行 `bun run <script>`：

| 脚本           | 命令                         | 说明                                |
|----------------|------------------------------|-------------------------------------|
| `dev:web`      | `turbo run dev --filter=web` | 启动 Web 应用开发服务器             |
| `build`        | `turbo run build`            | 构建所有应用                        |
| `lint`         | `oxlint`                     | 运行 oxlint 代码检查                |
| `format`       | `oxfmt`                      | 格式化代码                          |
| `format:check` | `oxfmt --check`              | 检查代码格式 (不修改文件)           |
| `prepare`      | `simple-git-hooks`           | 安装 Git Hooks (安装依赖时自动执行) |

## apps/web 脚本

在 `apps/web/` 目录下执行，或通过根目录 Turborepo 调用：

| 脚本        | 命令           | 说明                   |
|-------------|----------------|------------------------|
| `dev`       | `vite`         | 启动 Vite 开发服务器   |
| `build`     | `vite build`   | 构建生产产物到 `dist/` |
| `preview`   | `vite preview` | 预览构建产物           |
| `typecheck` | `tsc --noEmit` | TypeScript 类型检查    |

## Turborepo 任务

定义在 `turbo.json`：

| 任务        | 依赖         | 缓存 | 输出      |
|-------------|--------------|------|-----------|
| `build`     | `^build`     | ✅    | `dist/**` |
| `dev`       | —            | ❌    | —         |
| `typecheck` | `^typecheck` | ❌    | —         |
| `test`      | `^build`     | ❌    | —         |

- `^build` 表示先构建依赖包，再构建当前包
- `dev` 任务标记为 `persistent`，不会自动退出

## Git Hooks

通过 `simple-git-hooks` 配置：

### pre-commit

执行 `bun lint-staged`，对暂存文件运行：

- `*.tsx`, `*.ts`, `*.json`, `*.jsonc` → `oxlint --fix` + `oxfmt`
- `*.css` → `oxfmt`
