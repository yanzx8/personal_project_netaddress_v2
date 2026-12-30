# 接口契约

| 项目 | 内容 |
|---|---|
| 文档编号 | IFC-20261230-01 |
| 版本 | v1.0 |
| 状态 | 已确认 |
| 日期 | 2026-12-30 |
| 关联方案 | [作品集网站 v2 技术方案](../specs/2026-12-30-portfolio-v2.md) |

## 1. 内容数据契约

`src/data/site.js` 导出 `site`，`src/data/projects.js` 导出 `projects`、`getProjectBySlug(slug)`、`getAdjacentProjects(slug)`。字段结构、长度上限与校验规则沿用原项目（`scripts/check-content.mjs` 未改动）：

- `site`：`name`、`title`、`tagline`、`issue { volume, year }`、`bio[]`、`facts[{ label, value }]`、`skills[{ group, items[{ name, note }] }]`、`contacts[{ label, value, href, icon }]`、`resume { label, href, available }`、`seo { title, description }`。
- `projects[]`：`slug`、`index`、`title`、`subtitle`、`category`、`year`、`role`、`duration`、`summary`、`tags[]`、`sample`、`cover { src, alt }`、`links { demo, repo }`、`background[]`、`approach[{ title, text }]`、`architecture { caption, layers[] }`、`gallery[{ src, alt, caption, ratio }]`、`metrics[{ value, unit, label, note }]`、`charts[{ id, title, note, type, x, series[{ name, data }], yUnit }]`、`takeaways[]`。

校验命令：`npm run check:content`（普通）/ `npm run check:content -- --release`（发布）。普通模式基线输出 `内容校验通过：项目 2 个，图表 4 张，示例项目 2 个`。

## 2. 组件接口

全部为 React 函数组件（JSX），无对外自定义事件。

| 组件 | 输入 | 职责 |
|---|---|---|
| `Spotlight` | 无 | 挂载全局光斑监听，渲染固定背景光效层 |
| `SiteHeader` | 无（读取 `site`） | 固定顶栏、导航、简历按钮、移动端菜单、滚动隐藏、当前分区高亮 |
| `SideRails` | 无（读取 `site`） | 左侧社交竖排、右侧邮箱竖排；≤1080px 隐藏（避免与内容区重叠） |
| `Hero` | `site` | 首页首屏：问候语、`name`、`title`、`tagline`、按钮 |
| `AboutSection` | `site` | `#about`：简介、facts、技能分组 |
| `WorkSection` | `projects` | `#projects`：项目卡片列表 |
| `ProjectCard` | `project`, `index` | 单个项目卡片：封面、分类/年份、标题、摘要、标签、前 3 项指标、查看链接、指针高光 |
| `ContactSection` | `site` | `#contact`：大号邮箱、其余联系方式、简历按钮 |
| `SiteFooter` | `site` | 版权行 |
| `Reveal` | `as`, `delay`, `className`, `children` | 滚动显隐包装组件（IntersectionObserver） |
| `ProjectGallery` | `items` | 界面截图列表；空数组不渲染 |
| `ArchitectureDiagram` | `spec` | 分层架构图，强调节点 `.is-emphasis` |
| `MetricTile` | `metric`, `index` | 指标卡片 |
| `EChart` | `spec` | ECharts 深色主题图表；无数据显示「暂无图表数据」 |
| `SealMark` | `text`, `size` | 方形字标 |
| `Icon` | `name`, `size` | 内联 SVG 图标，未识别回退 `link` |

IconName 枚举：`arrow-right`、`arrow-left`、`arrow-up-right`、`download`、`mail`、`github`、`link`、`chevron-down`、`menu`、`close`。

## 3. 路由与锚点

使用 `react-router-dom` 的 `BrowserRouter`，`base` 为 `/`。

| 路径 | 页面 | `document.title` | 说明 |
|---|---|---|---|
| `/` | Home | `site.seo.title` | Hero、`#about`、`#projects`、`#contact` |
| `/projects/:slug` | ProjectDetail | `<title> — <site.name>`；未知 slug 为 404 标题 | 项目详情 |
| 其他 | NotFound | `页面未找到（404） — <site.name>` | 404 |

锚点：`#about`、`#projects`、`#contact` 均在首页。`ScrollManager` 在路由变化时：有 hash 则等待元素出现后滚动（预留顶栏高度），否则滚动到顶部。`MetaSync` 在路由变化后同步 `title`、`description`、`og:title`、`og:description`。

首屏元信息映射：`vite.config.js` 的 `initialMetaPlugin` 在 `<head>` 注入同步脚本，覆盖 `home`、`notFound` 与全部项目 `slug`。

## 4. 部署配置接口

| 配置项 | 值 |
|---|---|
| 包管理器 | npm |
| 构建命令 | `npm run build`（`vite build`） |
| 输出目录 | `dist` |
| 预览 | `npm run preview`（`http://127.0.0.1:4173`） |
| 内容校验 | `npm run check:content` |
| Node 版本 | 22（`.node-version`） |
| 运行时外部请求 | 无 |
| SPA 重写 | `public/_redirects` → `/* /index.html 200` |
| 宿主平台 | Cloudflare Pages |

## 5. 渲染容错

| 场景 | 行为 |
|---|---|
| `charts[].series` 或 `x` 为空 | 不初始化 ECharts，显示「暂无图表数据」 |
| `gallery` 为空 | 不渲染界面截图区块 |
| `links.demo` / `links.repo` 缺省 | 对应按钮不渲染 |
| 未知 `slug` | 渲染 404 内容，标题含 404 |
| `contacts[].icon` 未识别 | 回退 `link` 图标 |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-30 | Dev | 初稿：数据契约沿用 v1，组件改为 React，路由去掉 `/about` |
