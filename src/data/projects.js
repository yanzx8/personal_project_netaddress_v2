/** 项目列表（示例内容，全部 sample: true，上线前按 docs/handover/04-content-guide.md 替换）。 */
export const projects = [
  {
    slug: 'ai-knowledge-agent',
    index: '01',
    title: '企业知识库 Agent 平台',
    subtitle: '把分散的文档变成可追问、可溯源的企业知识入口',
    category: 'AI Agent',
    year: 2026,
    role: '后端开发 / Agent 工程',
    duration: '2025.09 – 2026.01',
    summary: '面向企业内部文档的问答 Agent：混合检索加引用溯源，回答可核查，把人工查资料的时间压到分钟级。',
    tags: ['Java', 'Spring Boot', 'RAG', '向量检索'],
    sample: true,
    cover: {
      src: '/images/projects/ai-knowledge-agent/cover.svg',
      alt: '企业知识库 Agent 平台问答界面占位图',
    },
    links: {
      demo: 'https://example.com/demo/ai-knowledge-agent',
      repo: 'https://github.com/your-name/ai-knowledge-agent',
    },
    background: [
      '（示例内容，待替换）企业内部制度、技术文档和项目资料分散在多个系统里，新同事想查一条规范往往要先问人，再翻文档，耗时且容易得到过期答案。',
      '目标是做一个能直接问答的知识入口：回答必须给出引用来源，资料更新后能被及时检索到，并且对访问权限做隔离，不同部门只看到自己有权查看的内容。',
    ],
    approach: [
      {
        title: '混合检索',
        text: '对文档做结构感知切分，关键词检索与向量检索并行召回，再用重排模型合并排序，兼顾专有名词命中与语义相近。',
      },
      {
        title: '引用溯源',
        text: '生成回答时要求逐句附带来源片段，前端可展开查看原文位置，无可靠来源的问题明确拒答而不是编造。',
      },
      {
        title: '增量同步',
        text: '文档变更通过消息队列触发重新切分与向量化，旧版本索引异步下线，保证检索结果与资料现状一致。',
      },
    ],
    architecture: {
      caption: '企业知识库 Agent 平台整体分层结构（示例）',
      layers: [
        {
          label: '接入层',
          nodes: [
            { title: 'Web 前端', note: 'Vue 3 问答与引用展示' },
            { title: '开放 API', note: '鉴权与限流' },
          ],
        },
        {
          label: 'Agent 层',
          nodes: [
            { title: '编排服务', note: 'Spring Boot', emphasis: true },
            { title: '检索服务', note: '混合召回与重排' },
            { title: '生成服务', note: '模型路由与引用校验' },
          ],
        },
        {
          label: '数据层',
          nodes: [
            { title: '向量库', note: 'Milvus' },
            { title: 'MySQL', note: '文档元数据与权限' },
            { title: 'Redis', note: '会话与缓存' },
          ],
        },
      ],
    },
    gallery: [
      {
        src: '/images/projects/ai-knowledge-agent/shot-01.svg',
        alt: '知识库问答主界面，左侧会话列表，右侧为回答与引用来源',
        caption: '问答主界面：回答附带可展开的引用片段',
        ratio: '16/9',
      },
      {
        src: '/images/projects/ai-knowledge-agent/shot-02.svg',
        alt: '文档管理页面，显示文档列表、同步状态与权限设置',
        caption: '文档管理：查看同步状态与权限范围',
        ratio: '3/2',
      },
      {
        src: '/images/projects/ai-knowledge-agent/shot-03.svg',
        alt: '检索链路调试页面，显示召回文档与重排分数',
        caption: '检索调试：查看召回与重排结果',
        ratio: '16/9',
      },
    ],
    metrics: [
      { value: '91', unit: '%', label: '检索命中率', note: '示例数据，混合检索对比关键词检索' },
      { value: '<2', unit: 's', label: '首字响应', note: '示例数据，P95，知识库约 10 万片段' },
      { value: '3.4', unit: '倍', label: '查资料效率', note: '示例数据，对比人工检索耗时' },
    ],
    charts: [
      {
        id: 'hit-rate-compare',
        title: '不同检索方式的命中率',
        note: '示例数据，仅用于展示图表样式',
        type: 'bar',
        x: ['关键词检索', '向量检索', '混合检索'],
        series: [{ name: '命中率', data: [62, 78, 91] }],
        yUnit: '%',
      },
      {
        id: 'latency-by-scale',
        title: 'P95 响应时间随知识库规模变化',
        note: '示例数据，仅用于展示图表样式',
        type: 'line',
        x: ['1 万', '10 万', '50 万', '100 万'],
        series: [{ name: 'P95 响应', data: [420, 680, 950, 1280] }],
        yUnit: 'ms',
      },
    ],
    takeaways: [
      '检索质量决定问答质量上限，先把切分、召回和评测集做扎实，再谈提示词与模型选择。',
      '引用溯源既提升可信度，也让回答可以被人快速核对，比单纯追求流畅更重要。',
    ],
  },
  {
    slug: 'flash-order-system',
    index: '02',
    title: '高并发订单系统',
    subtitle: '面向大促场景的订单链路重构：削峰、幂等、最终一致',
    category: '后端系统',
    year: 2025,
    role: '后端开发',
    duration: '2025.03 – 2025.08',
    summary: '重构下单与支付回调链路，用消息队列削峰、状态机保证幂等，在 400 并发下把 P95 响应从 1.45 秒降到 520 毫秒。',
    tags: ['Java', 'Spring Boot', 'Redis', '消息队列'],
    sample: true,
    cover: {
      src: '/images/projects/flash-order-system/cover.svg',
      alt: '高并发订单系统订单列表界面占位图',
    },
    links: {
      demo: 'https://example.com/demo/flash-order-system',
      repo: 'https://github.com/your-name/flash-order-system',
    },
    background: [
      '（示例内容，待替换）大促开场瞬间订单量是平峰的十倍以上，旧的下单链路同步写库、同步扣库存，数据库连接池被打满，超时和重复下单同时出现。',
      '目标是在不改动核心业务规则的前提下，让下单接口在大促流量下保持稳定响应，并保证同一订单在重试、回调乱序时状态最终一致。',
    ],
    approach: [
      {
        title: '削峰填谷',
        text: '下单请求先写入消息队列，由消费者按数据库承受能力匀速处理，前端通过轮询查询订单状态，避免同步链路被瞬时流量击穿。',
      },
      {
        title: '幂等与状态机',
        text: '以业务单号作为幂等键，配合 Redis 与数据库唯一约束；订单状态流转由状态机约束，重复回调与乱序回调只做合法迁移。',
      },
      {
        title: '热点数据隔离',
        text: '库存扣减前置到 Redis 原子操作，数据库只做最终落账；热点商品按分片拆分库存，减少单键争用。',
      },
    ],
    architecture: {
      caption: '高并发订单系统整体分层结构（示例）',
      layers: [
        {
          label: '接入层',
          nodes: [
            { title: '订单网关', note: '限流、鉴权与幂等校验' },
            { title: '管理后台', note: '订单查询与人工处理' },
          ],
        },
        {
          label: '应用层',
          nodes: [
            { title: '订单服务', note: 'Spring Boot', emphasis: true },
            { title: '库存服务', note: 'Redis 预扣减' },
            { title: '支付回调', note: '签名校验与状态机' },
          ],
        },
        {
          label: '数据层',
          nodes: [
            { title: '消息队列', note: '削峰与异步落账' },
            { title: 'MySQL', note: '订单与流水' },
            { title: 'Redis', note: '幂等键与热点缓存' },
          ],
        },
      ],
    },
    gallery: [
      {
        src: '/images/projects/flash-order-system/shot-01.svg',
        alt: '订单列表页，显示分页、状态筛选与导出按钮',
        caption: '订单列表：支持按状态筛选与导出',
        ratio: '16/9',
      },
      {
        src: '/images/projects/flash-order-system/shot-02.svg',
        alt: '订单详情页，显示订单状态流转记录与支付信息',
        caption: '订单详情：完整展示状态流转记录',
        ratio: '3/2',
      },
      {
        src: '/images/projects/flash-order-system/shot-03.svg',
        alt: '压测监控页，显示并发请求下的响应时间与吞吐曲线',
        caption: '压测监控：优化前后指标对比',
        ratio: '16/9',
      },
    ],
    metrics: [
      { value: '99.9', unit: '%', label: '下单成功率', note: '示例数据，大促模拟流量' },
      { value: '520', unit: 'ms', label: 'P95 响应', note: '示例数据，并发 400 优化后' },
      { value: '3.2', unit: '倍', label: '吞吐提升', note: '示例数据，对比优化前压测结果' },
    ],
    charts: [
      {
        id: 'latency-by-concurrency',
        title: '不同并发下的 P95 响应时间',
        note: '示例数据，仅用于展示图表样式',
        type: 'line',
        x: ['50', '100', '200', '400'],
        series: [
          { name: '优化前', data: [120, 260, 610, 1450] },
          { name: '优化后', data: [85, 150, 280, 520] },
        ],
        yUnit: 'ms',
      },
      {
        id: 'throughput-compare',
        title: '优化前后吞吐对比',
        note: '示例数据，仅用于展示图表样式',
        type: 'bar',
        x: ['优化前', '优化后'],
        series: [{ name: 'QPS', data: [3200, 9800] }],
        yUnit: 'QPS',
      },
    ],
    takeaways: [
      '削峰不是把问题往后拖，而是把系统处理能力变成可预期的常量，再让入口去适配它。',
      '幂等要在离用户最近的一层做，越靠前拦截，后面整条链路越简单。',
    ],
  },
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug) {
  const length = projects.length
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1 || length <= 1) return { prev: null, next: null }
  return {
    prev: projects[(index - 1 + length) % length],
    next: projects[(index + 1) % length],
  }
}
