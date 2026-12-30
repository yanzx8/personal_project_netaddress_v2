# 个人作品集网站 v2 文档中心

Vue 3 版站点（`personal_project_netaddress`）之外的全新重设计方案：React 18 + Vite 纯静态站点，深蓝底 + 薄荷绿 + 鼠标手电筒视觉（参照 `v4-main` / brittanychiang.com），单页首页（Hero → 关于 → 作品 → 联系）+ 项目详情页，部署在 Cloudflare Pages。

## 1. 文档索引

| 文档 | 内容 | 状态 |
|---|---|---|
| [CHANGELOG.md](CHANGELOG.md) | 变更记录 | 维护中 |
| [specs/2026-12-30-portfolio-v2.md](specs/2026-12-30-portfolio-v2.md) | 技术方案：需求、取舍、假设、接口变更、改动点、验收标准 AC、测试用例 TC、自测记录 | 已确认 |
| [handover/01-interface-contract.md](handover/01-interface-contract.md) | 接口契约：内容数据、组件接口、路由与锚点、部署配置、校验脚本 | 已确认 |
| [handover/02-design-system.md](handover/02-design-system.md) | 设计规范 v3.0：深蓝 + 薄荷绿、手电筒光效、字体、版式、动效、无障碍 | 已确认 |
| [handover/03-deployment-runbook.md](handover/03-deployment-runbook.md) | 部署运维手册：本地命令与 Cloudflare Pages 部署 | 已确认 |
| [handover/04-content-guide.md](handover/04-content-guide.md) | 内容维护指南：占位替换、字段规则、图片规范 | 已确认 |
| [handover/05-test-acceptance-checklist.md](handover/05-test-acceptance-checklist.md) | 测试验收清单：TC 用例矩阵与 AC 追溯 | 已确认 |

## 2. 文档规范

- 文档编号：`SPEC-<yyyyMMdd>-<序号>`、`IFC-`、`DS-`、`OPS-`、`CNT-`、`TAC-`。
- 版本号遵循语义化版本；需求变化先改方案与验收标准，再改代码。
- 源码、脚本、`public/` 在 Dev 归属内；`docs/qa/` 归 QA。

## 3. 常用命令

- 安装：`npm ci`
- 构建：`npm run build`
- 内容校验：`npm run check:content`；发布前 `npm run check:content -- --release`
- 本地预览：`npm run preview`（`http://127.0.0.1:4173`）
- 开发：`npm run dev`
