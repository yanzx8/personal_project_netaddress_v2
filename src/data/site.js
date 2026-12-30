/** 站点配置数据（占位内容，上线前按 docs/handover/04-content-guide.md 替换）。 */
export const site = {
  name: '你的名字',
  title: 'Java 后端开发 / AI Agent 全栈',
  tagline: '把服务端做稳，把 Agent 做实用。',
  issue: { volume: 'VOL.01', year: 2026 },
  bio: [
    '这里是个人简介第一段（占位）。我是一名 Java 后端开发者，主要做高并发服务端、分布式系统与 AI Agent 的工程化落地，习惯从业务目标和约束出发做技术取舍。',
    '这里是个人简介第二段（占位）。做过订单、支付、知识库问答等方向的项目，关注系统稳定性、可观测性与数据一致性，也在持续把大模型能力做成可交付的产品功能。',
  ],
  facts: [
    { label: '方向', value: 'Java 后端 · AI Agent' },
    { label: '技术栈', value: 'Spring Boot · Redis · MySQL' },
    { label: '状态', value: '开放新机会（占位）' },
  ],
  skills: [
    {
      group: '后端',
      items: [
        { name: 'Java', note: 'Spring Boot / Spring Cloud' },
        { name: '并发与 JVM', note: '线程池、锁与调优' },
        { name: '接口设计', note: 'REST、幂等与限流' },
      ],
    },
    {
      group: 'AI Agent',
      items: [
        { name: '检索增强生成', note: '切分、召回与重排' },
        { name: '工具调用', note: 'Function Calling' },
        { name: '提示词工程', note: '结构化输出与评测' },
      ],
    },
    {
      group: '数据存储',
      items: [
        { name: 'MySQL', note: '索引与事务' },
        { name: 'Redis', note: '缓存、分布式锁' },
        { name: '向量数据库', note: 'Milvus / pgvector' },
      ],
    },
    {
      group: '工程与部署',
      items: [
        { name: 'Docker', note: '镜像与编排' },
        { name: 'Linux', note: '排障与性能分析' },
        { name: 'CI/CD', note: 'GitHub Actions' },
      ],
    },
  ],
  contacts: [
    { label: '邮箱', value: 'hello@example.com', href: 'mailto:hello@example.com', icon: 'mail' },
    { label: 'GitHub', value: 'github.com/your-name', href: 'https://github.com/your-name', icon: 'github' },
    { label: '博客', value: 'example.com/blog', href: 'https://example.com/blog', icon: 'link' },
  ],
  resume: { label: '下载简历', href: '/resume.pdf', available: true },
  seo: {
    title: '你的名字 — 个人作品集',
    description: 'Java 后端开发（AI Agent 全栈）的个人作品集：项目索引、技术架构、量化成果与联系方式。',
  },
}
