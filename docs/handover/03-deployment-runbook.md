# 部署运维手册

| 项目 | 内容 |
|---|---|
| 文档编号 | OPS-20261230-01 |
| 版本 | v1.0 |
| 状态 | 已确认 |
| 日期 | 2026-12-30 |

## 1. 环境

- Node 22（`.node-version`），npm。
- 无运行时环境变量、无密钥。

## 2. 本地命令

| 命令 | 说明 |
|---|---|
| `npm ci` | 安装依赖 |
| `npm run dev` | 开发服务器 |
| `npm run build` | 构建到 `dist` |
| `npm run preview` | 预览构建产物，`http://127.0.0.1:4173` |
| `npm run check:content` | 内容校验；发布前 `npm run check:content -- --release` |

## 3. Cloudflare Pages 部署

- 方式 A（Git 集成）：连接仓库，构建命令 `npm run build`，输出目录 `dist`，环境变量 `NODE_VERSION=22`。
- 方式 B（直传）：`npm run build` 后通过 `wrangler pages deploy dist` 上传。
- SPA 回退：`public/_redirects` 随构建复制到 `dist/_redirects`，任一深链返回 `index.html`。

## 4. 发布流程

1. `npm run check:content -- --release` 通过（示例项目需先替换为真实内容）。
2. `npm run build` 通过。
3. 部署后冒烟：`/`、`/projects/<slug>`、未知路径、直达详情页标题正确、光效与减少动效回退正常。

## 5. 回滚

Cloudflare Pages 控制台选择上一个成功部署回滚。
