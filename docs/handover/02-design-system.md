# 设计规范（深蓝 + 手电筒）

| 项目 | 内容 |
|---|---|
| 文档编号 | DS-20261230-01 |
| 版本 | v3.0 |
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

| Token | 值 | 用途 | 对比度备注 |
|---|---|---|---|
| `--bg` | `#0A192F` | 页面底色 | 与 `--text` 约 8.3:1 |
| `--bg-deep` | `#020C1B` | 移动端菜单、深色浮层 | — |
| `--bg-card` | `#112240` | 卡片面板、图片框底 | 与 `--text` 约 7.3:1 |
| `--line` | `#233554` | 1px 细线、边框 | 装饰性 |
| `--text` | `#A8B2D1` | 正文 | 对 `--bg` 约 8.3:1 |
| `--text-muted` | `#8892B0` | 次级文字、图注 | 对 `--bg` 约 5.6:1 |
| `--text-strong` | `#CCD6F6` | 标题 | 对 `--bg` 约 12.6:1 |
| `--white` | `#E6F1FF` | 强调标题 | — |
| `--accent` | `#64FFDA` | 薄荷绿：编号、链接 hover、按钮描边、强调节点 | 对 `--bg` 约 15.6:1 |
| `--accent-tint` | `rgba(100, 255, 218, 0.1)` | 强调底、选中态 | 装饰用途 |

图表色板：`#64FFDA`、`#57CBFF`、`#CCD6F6`、`#F57DFF`、`#8892B0`。

## 3. 字体

| Token | 字体 | 用途 |
|---|---|---|
| `--font-sans` | `"Archivo Variable", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` | 标题与正文 |
| `--font-mono` | `"IBM Plex Mono", "SFMono-Regular", Consolas, monospace` | 编号、标签、元信息 |

全部通过 fontsource 自托管，不使用参考仓库中的 Calibre 与 SF Mono。

## 4. 版式

- 内容最大宽度 `1080px`，左右留白 `clamp(20px, 5vw, 48px)`；桌面端为固定侧栏预留边距。
- 首页：固定顶栏（72px，移动端 64px）、Hero 首屏（min-height 100vh）、关于 `#about`、作品 `#projects`、联系 `#contact`、版权行。
- 小节标题为「等宽薄荷绿编号 + 标题 + 细线」形式，如 `01. 关于我`。
- 项目卡片：桌面端 12 栏交错布局（图片与内容面板交叠），移动端纵向堆叠；内容面板底 `--bg-card`，圆角 4px。
- 详情页：Hero、界面截图、背景与思路、技术架构、量化成果、复盘、上下切换；章节按可见区块连续编号。

## 5. 手电筒光效

- 全局背景层：固定全屏、`pointer-events: none`、`z-index: 0`；`radial-gradient(600px circle at var(--spot-x) var(--spot-y), rgba(100,255,218,0.08), transparent 40%)`；仅在 `html.spotlight-on` 时可见。
- 卡片高光：`::before` 使用 `radial-gradient(400px circle at var(--mx) var(--my), rgba(100,255,218,0.1), transparent 40%)`，hover 时透明度 0 → 1。
- 启用条件：`matchMedia('(pointer: fine)')` 为真、`prefers-reduced-motion: no-preference`、`pointerType === 'mouse'`；事件用 `requestAnimationFrame` 合并。
- 关闭时保持静态深蓝底，不留占位。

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
