# 内容维护指南

| 项目 | 内容 |
|---|---|
| 文档编号 | CNT-20261230-01 |
| 版本 | v1.0 |
| 状态 | 已确认 |
| 日期 | 2026-12-30 |

## 1. 数据文件

- `src/data/site.js`：姓名、定位、简介（`bio`）、`facts`、技能（`skills`）、联系方式（`contacts`）、简历（`resume`）、SEO（`seo`）。
- `src/data/projects.js`：项目数组，数组顺序即首页从上到下的展示顺序。示例项目全部带 `sample: true`，上线前必须替换或删除，否则 `npm run check:content -- --release` 报错。

## 2. 占位替换清单

| 项 | 当前值 | 替换为 |
|---|---|---|
| `site.name` | 你的名字 | 真实姓名（≤20 字符） |
| `site.title` | Java 后端开发 / AI Agent 全栈 | 定位行 |
| `site.contacts` | example.com / your-name 链接 | 真实邮箱、GitHub、博客 |
| `site.resume.href` | `/resume.pdf` | 真实简历，替换 `public/resume.pdf` |
| 项目 `links.demo` / `links.repo` | example.com / your-name | 真实链接 |
| 项目图片 | `public/images/projects/<slug>/*.svg` | 真实截图（建议 16:9，≤300KB） |

## 3. 新增项目

1. 在 `projects` 数组加入对象，字段按接口契约第 1 节，`slug` 只用小写字母、数字和连字符，`index` 两位数字且全站唯一。
2. 图片放到 `public/images/projects/<slug>/`，`cover.src` 与 `gallery[].src` 以 `/images/projects/<slug>/` 开头。
3. 运行 `npm run check:content`，按报错修正后再提交。

## 4. 文案风格

- 第一人称、具体、克制；不用 emoji；不写营销口号。
- 示例数据在 `note` 中注明「示例数据」，替换为真实数据后删除该说明。

## 5. 常见错误

| 报错 | 原因 |
|---|---|
| `文件不存在` | 图片未放到 `public/images/projects/<slug>/` 或文件名写错 |
| `发布模式不允许 sample: true` | 尚未替换示例项目 |
| `文案包含 emoji 字符` | 文案或 alt 中出现 emoji |
