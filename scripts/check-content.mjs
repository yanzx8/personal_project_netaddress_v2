/** 内容校验脚本：按 docs/handover/01-interface-contract.md 第 2、6 节校验 site.js 与 projects.js。 */
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../src/data/site.js'
import { projects } from '../src/data/projects.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC_DIR = path.join(ROOT, 'public')
const RELEASE = process.argv.includes('--release')

const CATEGORIES = ['AI Agent', '后端系统', '全栈应用', '其他']
const CHART_TYPES = ['bar', 'line']
const RATIOS = ['16/9', '3/2']
const ICON_NAMES = [
  'arrow-right',
  'arrow-left',
  'arrow-up-right',
  'download',
  'mail',
  'github',
  'link',
  'chevron-down',
  'menu',
  'close',
]
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const EMOJI_RE = /\p{Extended_Pictographic}/u

const errors = []

function fail(loc, reason) {
  errors.push(`${loc}: ${reason}`)
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const charLen = (s) => Array.from(s).length
const isFiniteNumber = (v) => typeof v === 'number' && Number.isFinite(v)

function checkString(value, loc, { min = 1, max = Infinity, pattern, required = true } = {}) {
  if (value === undefined) {
    if (required) fail(loc, '必填字段缺失')
    return false
  }
  if (typeof value !== 'string') {
    fail(loc, `应为字符串，实际为 ${value === null ? 'null' : typeof value}`)
    return false
  }
  const n = charLen(value)
  if (n < min) {
    fail(loc, `长度 ${n} 小于下限 ${min}`)
    return false
  }
  if (n > max) {
    fail(loc, `长度 ${n} 超过上限 ${max}`)
    return false
  }
  if (pattern && !pattern.test(value)) {
    fail(loc, `格式不合法：${JSON.stringify(value)}`)
    return false
  }
  return true
}

function checkArray(value, loc, { min = 0, max = Infinity } = {}) {
  if (value === undefined || value === null) {
    fail(loc, '必填字段缺失')
    return false
  }
  if (!Array.isArray(value)) {
    fail(loc, '应为数组')
    return false
  }
  if (value.length < min) {
    fail(loc, `数量 ${value.length} 小于下限 ${min}`)
  }
  if (value.length > max) {
    fail(loc, `数量 ${value.length} 超过上限 ${max}`)
  }
  return true
}

function checkYear(value, loc) {
  if (value === undefined || value === null) {
    fail(loc, '必填字段缺失')
    return
  }
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1900 || value > 2100) {
    fail(loc, '应为 1900–2100 的四位整数')
  }
}

function publicFileExists(href) {
  return existsSync(path.join(PUBLIC_DIR, href.replace(/^\/+/, '')))
}

function checkImage(item, loc, prefix) {
  if (!isObject(item)) {
    fail(loc, '必填字段缺失或不是对象')
    return
  }
  const srcLoc = `${loc}.src`
  if (checkString(item.src, srcLoc)) {
    if (!item.src.startsWith(prefix)) {
      fail(srcLoc, `路径必须以 ${prefix} 开头`)
    } else if (!publicFileExists(item.src)) {
      fail(srcLoc, `文件不存在：public${item.src}`)
    }
  }
  checkString(item.alt, `${loc}.alt`, { max: 60 })
}

function validateSite(s) {
  if (!isObject(s)) {
    fail('site', '应为对象')
    return
  }
  checkString(s.name, 'site.name', { max: 20 })
  checkString(s.title, 'site.title', { max: 40 })
  checkString(s.tagline, 'site.tagline', { max: 60 })

  if (!isObject(s.issue)) {
    fail('site.issue', '必填字段缺失或不是对象')
  } else {
    checkString(s.issue.volume, 'site.issue.volume', { pattern: /^VOL\.\d{2}$/ })
    checkYear(s.issue.year, 'site.issue.year')
  }

  if (checkArray(s.bio, 'site.bio', { min: 1, max: 4 })) {
    s.bio.forEach((text, i) => checkString(text, `site.bio[${i}]`, { max: 300 }))
  }

  if (checkArray(s.facts, 'site.facts', { min: 1, max: 4 })) {
    s.facts.forEach((fact, i) => {
      const loc = `site.facts[${i}]`
      if (!isObject(fact)) return fail(loc, '应为对象')
      checkString(fact.label, `${loc}.label`, { max: 8 })
      checkString(fact.value, `${loc}.value`, { max: 30 })
    })
  }

  if (checkArray(s.skills, 'site.skills', { min: 1, max: 6 })) {
    s.skills.forEach((group, i) => {
      const loc = `site.skills[${i}]`
      if (!isObject(group)) return fail(loc, '应为对象')
      checkString(group.group, `${loc}.group`, { max: 10 })
      if (checkArray(group.items, `${loc}.items`, { min: 1, max: 8 })) {
        group.items.forEach((item, j) => {
          const itemLoc = `${loc}.items[${j}]`
          if (!isObject(item)) return fail(itemLoc, '应为对象')
          checkString(item.name, `${itemLoc}.name`, { max: 30 })
          checkString(item.note, `${itemLoc}.note`, { min: 0, max: 40, required: false })
        })
      }
    })
  }

  if (checkArray(s.contacts, 'site.contacts', { min: 1, max: 6 })) {
    s.contacts.forEach((contact, i) => {
      const loc = `site.contacts[${i}]`
      if (!isObject(contact)) return fail(loc, '应为对象')
      checkString(contact.label, `${loc}.label`, { max: 10 })
      checkString(contact.value, `${loc}.value`, { max: 40 })
      if (checkString(contact.href, `${loc}.href`)) {
        if (!contact.href.startsWith('mailto:') && !contact.href.startsWith('https://')) {
          fail(`${loc}.href`, '必须以 mailto: 或 https:// 开头')
        }
      }
      if (checkString(contact.icon, `${loc}.icon`) && !ICON_NAMES.includes(contact.icon)) {
        fail(`${loc}.icon`, `不在图标枚举内：${JSON.stringify(contact.icon)}`)
      }
    })
  }

  if (!isObject(s.resume)) {
    fail('site.resume', '必填字段缺失或不是对象')
  } else {
    checkString(s.resume.label, 'site.resume.label', { max: 10 })
    const hrefOk = checkString(s.resume.href, 'site.resume.href')
    if (hrefOk && !s.resume.href.startsWith('/')) {
      fail('site.resume.href', '必须以 / 开头')
    }
    if (typeof s.resume.available !== 'boolean') {
      fail('site.resume.available', '应为布尔值')
    } else if (s.resume.available && hrefOk && s.resume.href.startsWith('/') && !publicFileExists(s.resume.href)) {
      fail('site.resume.href', `文件不存在：public${s.resume.href}`)
    }
  }

  if (!isObject(s.seo)) {
    fail('site.seo', '必填字段缺失或不是对象')
  } else {
    checkString(s.seo.title, 'site.seo.title', { max: 60 })
    checkString(s.seo.description, 'site.seo.description', { max: 160 })
  }
}

function validateChart(chart, loc, chartIds) {
  if (!isObject(chart)) {
    fail(loc, '应为对象')
    return
  }
  if (checkString(chart.id, `${loc}.id`, { pattern: SLUG_RE })) {
    if (chartIds.has(chart.id)) fail(`${loc}.id`, `图表 id "${chart.id}" 在项目内重复`)
    chartIds.add(chart.id)
  }
  checkString(chart.title, `${loc}.title`, { max: 30 })
  checkString(chart.note, `${loc}.note`, { min: 0, max: 60, required: false })
  if (checkString(chart.type, `${loc}.type`) && !CHART_TYPES.includes(chart.type)) {
    fail(`${loc}.type`, `不在枚举内：${JSON.stringify(chart.type)}`)
  }

  let x = null
  if (checkArray(chart.x, `${loc}.x`, { max: 12 })) {
    chart.x.forEach((label, i) => checkString(label, `${loc}.x[${i}]`, { max: 12 }))
    x = chart.x
  }

  if (checkArray(chart.series, `${loc}.series`, { max: 4 })) {
    const hasX = Array.isArray(x) && x.length > 0
    chart.series.forEach((series, i) => {
      const seriesLoc = `${loc}.series[${i}]`
      if (!isObject(series)) return fail(seriesLoc, '应为对象')
      checkString(series.name, `${seriesLoc}.name`, { max: 20 })
      if (!Array.isArray(series.data)) {
        fail(`${seriesLoc}.data`, '应为数组')
        return
      }
      if (!hasX || chart.series.length === 0) return
      if (series.data.length !== x.length) {
        fail(`${seriesLoc}.data`, `长度 ${series.data.length} 与 x 长度 ${x.length} 不一致`)
      }
      series.data.forEach((value, j) => {
        if (!isFiniteNumber(value)) {
          fail(`${seriesLoc}.data[${j}]`, `应为有限数字，实际为 ${JSON.stringify(value)}`)
        }
      })
    })
  }

  checkString(chart.yUnit, `${loc}.yUnit`, { min: 0, max: 10, required: false })
}

function validateArchitecture(arch, loc) {
  if (!isObject(arch)) {
    fail(loc, '必填字段缺失或不是对象')
    return
  }
  checkString(arch.caption, `${loc}.caption`, { max: 60 })
  if (!checkArray(arch.layers, `${loc}.layers`, { min: 1, max: 5 })) return
  arch.layers.forEach((layer, i) => {
    const layerLoc = `${loc}.layers[${i}]`
    if (!isObject(layer)) return fail(layerLoc, '应为对象')
    checkString(layer.label, `${layerLoc}.label`, { max: 8 })
    if (!checkArray(layer.nodes, `${layerLoc}.nodes`, { min: 1, max: 6 })) return
    let emphasisCount = 0
    layer.nodes.forEach((node, j) => {
      const nodeLoc = `${layerLoc}.nodes[${j}]`
      if (!isObject(node)) return fail(nodeLoc, '应为对象')
      checkString(node.title, `${nodeLoc}.title`, { max: 20 })
      checkString(node.note, `${nodeLoc}.note`, { min: 0, max: 30, required: false })
      if (node.emphasis !== undefined && typeof node.emphasis !== 'boolean') {
        fail(`${nodeLoc}.emphasis`, '应为布尔值')
      }
      if (node.emphasis === true) emphasisCount += 1
    })
    if (emphasisCount > 1) {
      fail(`${layerLoc}.nodes`, `强调节点数 ${emphasisCount} 超过上限 1`)
    }
  })
}

function validateProject(project, i, slugs, indexes) {
  const slugKey = isObject(project) && typeof project.slug === 'string' && project.slug ? project.slug : '?'
  const base = `projects[${i}](${slugKey})`
  if (!isObject(project)) {
    fail(`projects[${i}]`, '应为对象')
    return
  }

  const slugOk = checkString(project.slug, `${base}.slug`, { max: 40, pattern: SLUG_RE })
  if (slugOk) {
    if (slugs.has(project.slug)) {
      fail(`${base}.slug`, `slug "${project.slug}" 重复（已出现在 projects[${slugs.get(project.slug)}]）`)
    } else {
      slugs.set(project.slug, i)
    }
  }
  if (checkString(project.index, `${base}.index`, { min: 2, max: 2, pattern: /^\d{2}$/ })) {
    if (indexes.has(project.index)) {
      fail(`${base}.index`, `index "${project.index}" 重复（已出现在 projects[${indexes.get(project.index)}]）`)
    } else {
      indexes.set(project.index, i)
    }
  }

  checkString(project.title, `${base}.title`, { max: 30 })
  checkString(project.subtitle, `${base}.subtitle`, { max: 50 })
  if (checkString(project.category, `${base}.category`) && !CATEGORIES.includes(project.category)) {
    fail(`${base}.category`, `不在枚举内：${JSON.stringify(project.category)}`)
  }
  checkYear(project.year, `${base}.year`)
  checkString(project.role, `${base}.role`, { max: 30 })
  checkString(project.duration, `${base}.duration`, { max: 20 })
  checkString(project.summary, `${base}.summary`, { min: 10, max: 120 })
  if (checkArray(project.tags, `${base}.tags`, { min: 1, max: 6 })) {
    project.tags.forEach((tag, j) => checkString(tag, `${base}.tags[${j}]`, { max: 12 }))
  }
  if (typeof project.sample !== 'boolean') {
    fail(`${base}.sample`, '应为布尔值')
  }

  const prefix = typeof project.slug === 'string' ? `/images/projects/${project.slug}/` : '/images/projects/'
  checkImage(project.cover, `${base}.cover`, prefix)

  if (!isObject(project.links)) {
    fail(`${base}.links`, '必填字段缺失或不是对象')
  } else {
    for (const key of ['demo', 'repo']) {
      const value = project.links[key]
      if (value === undefined) continue
      if (checkString(value, `${base}.links.${key}`) && !value.startsWith('https://')) {
        fail(`${base}.links.${key}`, '必须以 https:// 开头')
      }
    }
  }

  if (checkArray(project.background, `${base}.background`, { min: 1, max: 4 })) {
    project.background.forEach((text, j) => checkString(text, `${base}.background[${j}]`, { max: 400 }))
  }

  if (checkArray(project.approach, `${base}.approach`, { min: 1, max: 5 })) {
    project.approach.forEach((item, j) => {
      const loc = `${base}.approach[${j}]`
      if (!isObject(item)) return fail(loc, '应为对象')
      checkString(item.title, `${loc}.title`, { max: 20 })
      checkString(item.text, `${loc}.text`, { max: 200 })
    })
  }

  validateArchitecture(project.architecture, `${base}.architecture`)

  if (checkArray(project.gallery, `${base}.gallery`, { max: 8 })) {
    project.gallery.forEach((item, j) => {
      const loc = `${base}.gallery[${j}]`
      checkImage(item, loc, prefix)
      if (!isObject(item)) return
      checkString(item.caption, `${loc}.caption`, { max: 40 })
      if (item.ratio !== undefined && checkString(item.ratio, `${loc}.ratio`)) {
        if (!RATIOS.includes(item.ratio)) fail(`${loc}.ratio`, `不在枚举内：${JSON.stringify(item.ratio)}`)
      }
    })
  }

  if (checkArray(project.metrics, `${base}.metrics`, { max: 4 })) {
    project.metrics.forEach((metric, j) => {
      const loc = `${base}.metrics[${j}]`
      if (!isObject(metric)) return fail(loc, '应为对象')
      checkString(metric.value, `${loc}.value`, { max: 8 })
      checkString(metric.unit, `${loc}.unit`, { max: 6 })
      checkString(metric.label, `${loc}.label`, { max: 16 })
      checkString(metric.note, `${loc}.note`, { min: 0, max: 30, required: false })
    })
  }

  const chartIds = new Set()
  if (checkArray(project.charts, `${base}.charts`, { max: 4 })) {
    project.charts.forEach((chart, j) => validateChart(chart, `${base}.charts[${j}]`, chartIds))
  }

  if (checkArray(project.takeaways, `${base}.takeaways`, { min: 1, max: 4 })) {
    project.takeaways.forEach((text, j) => checkString(text, `${base}.takeaways[${j}]`, { max: 120 }))
  }
}

function validateProjects(list) {
  if (!Array.isArray(list) || list.length === 0) {
    fail('projects', '应为非空数组')
    return
  }
  const slugs = new Map()
  const indexes = new Map()
  list.forEach((project, i) => validateProject(project, i, slugs, indexes))
  if (RELEASE) {
    list.forEach((project, i) => {
      if (isObject(project) && project.sample === true) {
        const slug = typeof project.slug === 'string' ? project.slug : '?'
        fail(`projects[${i}](${slug}).sample`, '发布模式不允许 sample: true 的示例项目')
      }
    })
  }
}

function walkStrings(value, loc) {
  if (typeof value === 'string') {
    if (EMOJI_RE.test(value)) fail(loc, '文案包含 emoji 字符')
    return
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => walkStrings(item, `${loc}[${i}]`))
    return
  }
  if (isObject(value)) {
    for (const [key, item] of Object.entries(value)) walkStrings(item, `${loc}.${key}`)
  }
}

validateSite(site)
validateProjects(projects)
walkStrings(site, 'site')
if (Array.isArray(projects)) {
  projects.forEach((project, i) => {
    const slug = isObject(project) && typeof project.slug === 'string' ? project.slug : '?'
    walkStrings(project, `projects[${i}](${slug})`)
  })
}

const projectCount = Array.isArray(projects) ? projects.length : 0
const chartCount = Array.isArray(projects)
  ? projects.reduce((sum, p) => sum + (isObject(p) && Array.isArray(p.charts) ? p.charts.length : 0), 0)
  : 0
const sampleCount = Array.isArray(projects)
  ? projects.filter((p) => isObject(p) && p.sample === true).length
  : 0

if (errors.length > 0) {
  for (const message of errors) console.error(`[ERROR] ${message}`)
  console.error(`内容校验失败：${errors.length} 项错误`)
  process.exit(1)
}

const prefix = RELEASE ? '发布校验通过' : '内容校验通过'
console.log(`${prefix}：项目 ${projectCount} 个，图表 ${chartCount} 张，示例项目 ${sampleCount} 个`)
