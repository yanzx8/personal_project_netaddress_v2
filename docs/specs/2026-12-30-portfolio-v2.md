# 作品集网站 v2（React + Vite，深蓝 + 手电筒视觉）技术方案

| 项目 | 内容 |
|---|---|
| 文档编号 | SPEC-20261230-01 |
| 状态 | 已确认 |
| 版本 | v1.0 |
| 日期 | 2026-12-30 |
| 作者 | Dev |
| 关联文档 | [接口契约](../handover/01-interface-contract.md)、[设计规范](../handover/02-design-system.md)、[内容维护指南](../handover/04-content-guide.md)、[测试验收清单](../handover/05-test-acceptance-checklist.md) |

## 1. 背景与目标

项目负责人喜欢参考项目 `v4-main`（brittanychiang.com）的视觉：深蓝底、薄荷绿点缀、等宽编号、左右竖排侧栏与鼠标手电筒效果。决定在新目录 `personal_project_netaddress_v2` 从零起一个新项目，使用 React + Vite，大幅重做视觉；旧 Vue 3 项目保持不动。

目标结果：可构建、可校验、可部署的新站点，首页为单页分区（Hero → 关于 → 作品 → 联系），保留项目详情页承载原有数据（架构图、指标、ECharts、界面截图、复盘），内容沿用现有示例数据。

## 2. 非目标

- 不改旧项目 `personal_project_netaddress` 的任何文件。
- 不复刻参考项目的 Markdown 内容体系、工作经历时间线、博客 / archive、GitHub star 统计、开场 Loader 动画、Gatsby 与 styled-components。
- 不新增真实内容；示例项目仍为 `sample: true` 占位。
- 不做暗色/亮色切换、分类筛选、博客等功能。
- 不修改 `src/data/*` 的字段结构；不改 `check-content.mjs` 校验规则与输出。

## 3. 需求清单

### 3.1 功能需求（FR）

| 编号 | 需求 | 说明 |
|---|---|---|
| FR-01 | 技术栈迁移 | React 18 + Vite + react-router-dom，纯 JS/JSX；CSS 变量 + 普通 CSS；字体自托管（Archivo Variable / Noto Sans SC / IBM Plex Mono）。 |
| FR-02 | 首页单页分区 | `/`：Hero 首屏 → 关于（`#about`，简介、facts、技能）→ 作品（`#projects`）→ 联系（`#contact`）。 |
| FR-03 | 手电筒光效 | 桌面端（`pointer: fine` 且未开启减少动效）全屏背景径向柔光跟随指针；项目卡片 hover 边缘高光；触屏/减少动效静态回退。 |
| FR-04 | 顶栏与侧栏 | 固定顶栏：logo、编号导航（01. 关于 / 02. 作品 / 03. 联系）、简历按钮、滚动下隐上现、移动端全屏菜单；左侧社交竖排、右侧邮箱竖排（≤1080px 隐藏）。 |
| FR-05 | 项目详情页 | `/projects/:slug`：Hero、界面截图、背景与思路、技术架构、量化成果（指标 + ECharts 深色主题）、复盘、上下项目切换与左右方向键；未知 slug 显示 404 内容。 |
| FR-06 | 404 页 | 未知路径显示 404 页，可返回首页。 |
| FR-07 | 内容校验与首屏元信息 | `check:content` 基线输出不变；`initialMetaPlugin` 注入 home / 项目 / notFound 的首屏 title、description、og。 |
| FR-08 | 占位素材 | 8 张占位 SVG 改为深色配色；favicon 改为新配色；`resume.pdf`、`_redirects` 沿用。 |

### 3.2 非功能需求（NFR）

| 编号 | 类别 | 要求 | 是否硬性 |
|---|---|---|---|
| NFR-01 | 无障碍 | 正文与背景对比度 ≥ 4.5:1；键盘可达；焦点环可见；减少动效时关闭光斑跟随与滚动显隐 | 是 |
| NFR-02 | 性能 | 纯静态构建；字体、图标、图表自托管或内联；无运行时外部请求 | 是 |
| NFR-03 | 兼容性 | 1440 / 768 / 375 宽度无横向溢出；触屏设备可用 | 是 |

## 4. 方案取舍

| 决策点 | 选定方案 | 备选方案 | 选择理由 |
|---|---|---|---|
| 技术栈 | React + Vite + react-router，普通 CSS + CSS 变量 | Gatsby + styled-components；Vue 3 + Vite | 与参考同为 React；Vite 适配 Node 22 且构建快；普通 CSS 减少依赖 |
| 页面结构 | 单页首页 + 详情页 | 完全单页去掉详情页；保留独立关于页 | 保留详情页的架构图/图表/截图内容，同时拿到参考式首屏与分区 |
| 字体 | 开源替代：Archivo Variable / Noto Sans SC / IBM Plex Mono | 直接使用参考仓库的 Calibre、SF Mono | 参考字体为商业/专有字体，不可直接再分发 |
| 手电筒实现 | 原生 pointermove + rAF 写 CSS 变量 + radial-gradient | 第三方动效库 / canvas | 参考仓库无现成代码；原生实现零依赖、易回退 |
| 内容数据 | 直接沿用 v1 的 `site.js`、`projects.js` 与校验脚本 | 重新设计数据结构 | 内容与校验基线不变，降低回归面 |

## 5. 已做假设

- 导航使用 关于 / 作品 / 联系 三项，对应首页 `#about`、`#projects`、`#contact`；详情页点击 关于、联系 跳回首页对应锚点，当前项高亮为 作品。
- 联系区与页脚只在首页渲染完整联系内容，详情页只渲染版权行。
- 详情页不设侧边社交/邮箱竖条（侧栏为全站固定，隐藏规则同参考）。
- 手电筒仅对鼠标指针（`pointerType === 'mouse'` 且 `pointer: fine`）启用。
- 占位 SVG 用调色板映射直接换色，不重画构图。

## 6. 待确认问题

| 编号 | 问题 | 结论 | 状态 |
|---|---|---|---|
| Q-01 | 技术栈 | React + Vite | 已确认（2026-12-30） |
| Q-02 | 页面结构 | 单页首页 + 详情页，关于/技能并入首页 | 已确认（2026-12-30） |
| Q-03 | 内容数据 | 沿用现有示例数据 | 已确认（2026-12-30） |
| Q-04 | 配色 | 深蓝 `#0A192F` + 薄荷绿 `#64FFDA`（参考同款） | 已确认（2026-12-30） |

## 7. 接口变更

| 接口 | 变更类型 | 版本 | 说明 | 契约位置 |
|---|---|---|---|---|
| 路由与锚点 | 变更 | v1.0 | 删除 `/about`；首页新增 `#about` 分区；保留 `/`、`/projects/:slug`、404 | [接口契约](../handover/01-interface-contract.md) |
| 组件接口 | 变更 | v1.0 | 10 个组件改为 React 组件，新增 `Spotlight`、`Hero`、`AboutSection`、`WorkSection`、`ContactSection`、`SideRails`、`ProjectCard`、`Reveal` | 同上 |
| 设计规范 | 变更 | v3.0 | 工程图册浅色体系替换为深蓝 + 薄荷绿 + 手电筒光效 | [设计规范](../handover/02-design-system.md) |
| 内容数据 | 不变 | v1.0 | `site.js`、`projects.js` 字段与校验规则不变 | 同上 |

## 8. 改动点

| 文件 | 操作 | 职责 |
|---|---|---|
| `package.json`、`vite.config.js`、`index.html`、`.gitignore`、`.node-version` | 新增 | 项目脚手架与首屏元信息注入 |
| `scripts/check-content.mjs` | 复制 | 内容校验，逻辑不变 |
| `public/_redirects`、`favicon.svg`、`resume.pdf`、`images/projects/**` | 新增/修改 | SPA 重写、图标、简历、深色占位图 |
| `src/data/site.js`、`projects.js` | 复制 | 内容数据 |
| `src/seo.js` | 新增 | 路由元信息解析（首页 / 项目详情 / 404） |
| `src/charts/theme.js` | 新增 | ECharts 深色主题常量 |
| `src/styles/tokens.css`、`base.css` | 新增 | 设计令牌与基础样式 |
| `src/hooks/*`、`src/components/*`、`src/pages/*` | 新增 | 页面与组件实现 |

## 9. 验收标准（AC）

| 编号 | 验收标准（操作 + 预期） | 边界条件 |
|---|---|---|
| AC-01 | 执行 `npm run build`，退出码 0，生成 `dist/index.html` 与静态资源 | 无网络、无环境变量 |
| AC-02 | 执行 `npm run check:content`，退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」 | `--release` 时因示例项目报错退出码 1 |
| AC-03 | 打开 `/`：可见 Hero（问候语、姓名、定位、按钮）、关于、作品、联系四个区块；锚点 `#about`、`#projects`、`#contact` 可滚动定位且标题不被顶栏遮挡 | 1440 / 768 / 375 宽无横向溢出 |
| AC-04 | 鼠标在桌面端页面移动：背景出现跟随指针的径向柔光；移动停止后光斑停留在指针处 | `pointer: coarse` 或 `prefers-reduced-motion: reduce` 时不显示、不监听 |
| AC-05 | 鼠标悬停在项目卡片上：卡片内容面板出现跟随指针的边缘高光 | 触屏不适用 |
| AC-06 | 顶栏：首页滚动时当前分区对应导航项高亮；向下滚动隐藏、向上滚动出现；<768px 折叠为菜单按钮，展开后可点击导航并收起 | 详情页「作品」高亮 |
| AC-07 | 打开 `/projects/ai-knowledge-agent`：显示标题、截图、背景与思路、架构图、指标、两张图表、复盘、上下切换；图表为深色主题且可交互 | 无数据图表显示「暂无图表数据」 |
| AC-08 | 左右方向键在详情页切换上一个/下一个项目；未知 slug（如 `/projects/xxx`）与未知路径显示 404 页，`document.title` 含 404 | 输入框内按键不触发切换 |
| AC-09 | 直达 `/projects/flash-order-system` 首屏 title 为「高并发订单系统 — 你的名字」，description 为项目 summary | 直接刷新或新标签打开 |
| AC-10 | 文本可读性：正文 `#A8B2D1`、次级 `#8892B0` 对 `#0A192F` / `#112240` 对比度 ≥ 4.5:1；焦点环可见；`prefers-reduced-motion: reduce` 下无光斑跟随与滚动显隐 | 浏览器 DevTools 模拟 |

## 10. 测试用例清单（TC）

| 编号 | 对应 AC | 测试点 |
|---|---|---|
| TC-01 | AC-01 | 构建产物完整 |
| TC-02 | AC-02 | 内容校验通过与发布模式拦截示例项目 |
| TC-03 | AC-03 | 首页四区块与锚点滚动、三档宽度无溢出 |
| TC-04 | AC-04 | 光斑跟随、触屏与减少动效回退 |
| TC-05 | AC-05 | 卡片边缘高光 |
| TC-06 | AC-06 | 顶栏高亮、滚动行为、移动端菜单 |
| TC-07 | AC-07 | 详情页全部区块、图表深色主题与空数据占位 |
| TC-08 | AC-08 | 方向键切换、未知 slug 与未知路径 404 |
| TC-09 | AC-09 | 直达详情页首屏元信息 |
| TC-10 | AC-10 | 对比度、焦点环、减少动效 |

## 11. 风险与应对

| 风险 | 影响 | 可能性 | 应对措施 |
|---|---|---|---|
| 手电筒效果影响滚动性能 | 卡顿 | 低 | 仅写 CSS 变量，rAF 合并，`pointer: fine` 才注册 |
| 深色底对比度不足 | 可读性差 | 中 | 令牌按对比度选值，QA 核对 |
| 参考字体不可用 | 版权风险 | 高 | 全程使用开源 fontsource 字体 |

## 12. 自测记录

| 日期 | 命令 | 结果摘要 | 执行人 |
|---|---|---|---|
| 2026-12-30 | `npm run check:content` | 退出码 0，输出「内容校验通过：项目 2 个，图表 4 张，示例项目 2 个」 | Dev |
| 2026-12-30 | `npm run build` | 退出码 0，生成 `dist/`（仅有 JS chunk 超过 500 kB 的体积提示） | Dev |
| 2026-12-30 | `npm run preview` + 无头 Chrome 冒烟 | `/`、`/projects/ai-knowledge-agent`、未知路径与未知 slug 均按预期渲染，控制台无报错；1440 与 375 宽无横向溢出；`#about` / `#projects` 锚点定位距顶 88px（不遮挡）；鼠标移动写入 `--spot-x/--spot-y`、卡片 hover 高光生效；减少动效下显隐直接可见；触摸模拟 `(pointer: fine)` 为 false；详情页 2 张图表渲染、方向键切换正常；直达详情页首屏 title/description 正确；移动端菜单展开后三项链接全部可见 | Dev |

## 变更记录

| 版本 | 日期 | 修改人 | 说明 |
|---|---|---|---|
| v1.0 | 2026-12-30 | Dev | 初稿：技术栈迁移、首页单页分区、手电筒光效、详情页深色重制 |
