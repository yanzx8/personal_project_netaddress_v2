import { site } from './data/site.js'
import { getProjectBySlug } from './data/projects.js'

export const HOME_META = { title: site.seo.title, description: site.seo.description }

export const NOT_FOUND_META = {
  title: `页面未找到（404） — ${site.name}`,
  description: '页面不存在或项目已下线',
}

export function projectMeta(project) {
  return { title: `${project.title} — ${site.name}`, description: project.summary }
}

/** 按路径解析页面元信息：首页、项目详情（slug 命中）、其余一律按 404 处理。 */
export function resolvePathMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/' || path === '/index.html') return HOME_META
  const match = /^\/projects\/([^/]+)$/.exec(path)
  if (match) {
    let slug = match[1]
    try {
      slug = decodeURIComponent(slug)
    } catch {
      return NOT_FOUND_META
    }
    const project = getProjectBySlug(slug)
    if (project) return projectMeta(project)
  }
  return NOT_FOUND_META
}
