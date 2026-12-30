# 设计规范（深蓝 + 手电筒）

| 项目 | 内容 |
|---|---|
| 文档编号 | DS-20261230-01 |
| 版本 | v3.2 |
| 状态 | 已确认 |
| 日期 | 2026-12-30 |
| 维护人 | Dev |
| 关联方案 | [作品集网站 v2 技术方案](../specs/2026-12-30-portfolio-v2.md) |

## 1. 设计原则

1. 深蓝底、冷色文字、薄荷绿点睛；任意一屏内薄荷绿面积不超过 10%，只用于强调文本、按钮描边、编号、当前态与卡片高光。
2. 光效即氛围：背景柔光跟随鼠标（手电筒），卡片边缘高光跟随鼠标；光效只做低透明度叠加，不遮挡文字、不影响可读性。
3. 等宽字体只用于编号、标签、元信息与小型拉丁文字；中文正文与标题使用无衬线。
4. 一次性的滚动显隐与分区过渡，`prefers-reduced-motion` 时全部关闭。
5. 颜色、字号、间距、时长一律取 `src/styles/tokens.css`，组件不写死表外色值。

## 2. 色彩 Tokens

v3.1 起对齐线上参考站点（Slate 深蓝体系 + 青绿点缀）：

| Token | 值 | 用途 | 对比度备注 |
|---|---|---|---|
| `--bg` | `#0F172A` | 页面底色 | 与 `--text-muted` 约 7.0:1 |
| `--bg-deep` | `#0B1120` | 深色浮层 | — |
| `--bg-card` | `#1E293B` | 卡片、图片框底 | — |
| `--line` | `#1E293B` | 1px 细线 | 装饰性 |
| `--line-strong` | `#334155` | 边框、滚动条 | 装饰性 |
| `--text` | `#CBD5E1` | 正文强调 | 对 `--bg` 约 12:1 |
| `--text-muted` | `#94A3B8` | 正文、次级文字、图注 | 对 `--bg` 约 7.0:1 |
| `--text-strong` | `#E2E8F0` | 标题 | 对 `--bg` 约 13:1 |
| `--white` | `#F8FAFC` | 强调标题、hover | — |
| `--accent` | `#5EEAD4` | 青绿：编号、标签芯片、链接 hover、按钮描边、强调节点 | 对 `--bg` 约 13:1 |
| `--accent-tint` | `rgba(45, 212, 191, 0.1)` | 芯片底、强调底 | 装饰用途 |

图表色板：`#5EEAD4`、`#38BDF8`、`#E2E8F0`、`#F472B6`、`#94A3B8`。

## 3. 字体

| Token | 字体 | 用途 |
|---|---|---|
| `--font-sans` | `"Archivo Variable", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` | 标题与正文 |
| `--font-mono` | `"IBM Plex Mono", "SFMono-Regular", Consolas, monospace` | 编号、标签、元信息 |

全部通过 fontsource 自托管，不使用参考仓库中的 Calibre 与 SF Mono。

## 4. 版式

v3.1 起首页对齐线上参考站点的左右分栏（截图对照）：

- 首页桌面端（≥1024px）：两栏 `5fr : 7fr` 网格，最大宽 1500px。左栏 `position: sticky; top: 0; height: 100vh`：顶部姓名（`h1`）、定位行、tagline、简历按钮；中部纵向分区导航（关于 / 作品 / 联系，每项一条横线，当前项横线加长、文字加粗变白）；底部横排联系图标。右栏为可滚动内容区：`关于`（简介两段 + facts）→ `作品`（每项目一行）→ `技能栈`（4 组，2 列）→ `联系`（保持联系、邮箱按钮、其他联系方式）→ 版权行。
- 首页移动端（<1024px）：左栏折叠为顶部粘性导航条（姓名 + 横向三项导航，毛玻璃底，高约 56px），tagline、简历按钮、联系图标隐藏；内容区单列。
- 首页不渲染全局顶栏（`SiteHeader` 返回 null）；详情页与 404 保留固定顶栏（72px，移动端 64px）。
- 小节引导标题为等宽小字（`关于` / `作品` / `技能栈` / `联系`），项目标签为胶囊芯片（青绿文字 + `--accent-tint` 底）。
- 项目行（v3.2 起对齐参考站点列表）：每项目一行，左侧 176px 缩略图（16:10、圆角 6px、1px 细边框，hover 青绿描边与柔光），右侧依次为标题（带 `arrow-up-right` 图标的链接）、摘要、标签芯片、分类·年份小字；行间 48px；<640px 缩略图收窄为 112px。旧版 2 列卡片与环形描边高光取消。
- 简介文案简洁：两段各约 50 字，不写占位前缀。
- 详情页：Hero、界面截图、背景与思路、技术架构、量化成果、复盘、上下切换；章节按可见区块连续编号（沿用 v1.0 布局）。

## 5. 手电筒光效

- 背景层（`Spotlight`）：固定全屏、`pointer-events: none`、`z-index: 0`。固定一层左上角深蓝辉光 `radial-gradient(900px circle at 8% 0%, rgba(37,99,235,0.22), transparent 60%)`；其上 `::after` 跟随鼠标：`radial-gradient(600px circle at var(--spot-x) var(--spot-y), rgba(56,189,248,0.1), transparent 50%)`，仅在 `html.spotlight-on` 时可见。
- 卡片高光（`ProjectCard`）：`::before` 用 `mask-composite: exclude` 画出 1px 描边环形高光，`radial-gradient(360px circle at var(--mx) var(--my), rgba(94,234,212,0.55), rgba(226,232,240,0.12) 40%, transparent 70%)`；`::after` 为同位置的淡色内发光；hover 时透明度 0 → 1。
- 启用条件：`matchMedia('(pointer: fine)')` 为真、`prefers-reduced-motion: no-preference`、`pointerType === 'mouse'`；事件用 `requestAnimationFrame` 合并。
- 关闭时保留静态深蓝底与左上角辉光，不显示跟随光斑。

## 6. 动效

| Token | 值 | 用途 |
|---|---|---|
| `--dur-fast` | `160ms` | hover 颜色、图标位移 |
| `--dur-base` | `250ms` | 顶栏、面板过渡 |
| `--dur-reveal` | `500ms` | 滚动显隐 |
| `--ease` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | 通用缓动 |

## 7. 图标与素材

- 图标沿用内联 SVG 集合（Iconoir 线性 + Simple Icons GitHub），枚举见接口契约。
- 图片框：1px `--line` 边框，底 `--bg-card`，圆角 4px。
- 不用 emoji。

## 8. 无障碍

- 焦点环：`2px solid var(--accent)`，offset 3px。
- 正文与背景对比度 ≥ 4.5:1。
- 顶栏菜单按钮带 `aria-expanded`、`aria-controls`；跳过链接到 `#main`。
- `prefers-reduced-motion: reduce` 时关闭光斑跟随、滚动显隐与页面过渡。

## 9. 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v3.0 | 2026-12-30 | Dev | 初稿：深蓝 + 薄荷绿 + 手电筒光效、单页首页居中分区 |
| v3.1 | 2026-12-30 | Dev | 按线上参考站点截图改为左右分栏首页（左侧固定信息与分区导航，右侧内容区）；色板改为 Slate 深蓝 + 青绿；项目卡片改为 2 列缩略图卡片并加入环形描边高光 |
| v3.2 | 2026-12-30 | Dev | 按参考站点列表截图调整：作品改为每项目一行（左缩略图 + 右标题/摘要/芯片/元信息），技能栈移到作品下方，简介文案精简为两段 |
