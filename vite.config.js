import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { projects } from './src/data/projects.js'
import { HOME_META, NOT_FOUND_META, projectMeta } from './src/seo.js'

/**
 * 在 <head> 注入同步脚本，首屏绘制前按当前路径设置 title、description 与 OG 文本，
 * 避免直达详情页时先显示首页标题。映射表在构建时由同一份数据生成。
 */
function initialMetaPlugin() {
  const table = {
    home: HOME_META,
    notFound: NOT_FOUND_META,
    projects: Object.fromEntries(projects.map((project) => [project.slug, projectMeta(project)])),
  }
  const data = JSON.stringify(table)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
  const script =
    `(function(){var M=${data};` +
    'var p=location.pathname.replace(/\\/+$/,"")||"/";' +
    'var m=/^\\/projects\\/([^/]+)$/.exec(p);var i=M.notFound;' +
    'if(m){var s=m[1];try{s=decodeURIComponent(s)}catch(e){}' +
    'i=Object.prototype.hasOwnProperty.call(M.projects,s)?M.projects[s]:M.notFound}' +
    'else if(p==="/"||p==="/index.html"){i=M.home}' +
    'document.title=i.title;' +
    'var q=function(sel,v){var e=document.querySelector(sel);if(e)e.setAttribute("content",v)};' +
    'q(\'meta[name="description"]\',i.description);' +
    'q(\'meta[property="og:title"]\',i.title);' +
    'q(\'meta[property="og:description"]\',i.description)})();'

  return {
    name: 'initial-meta',
    transformIndexHtml() {
      return [{ tag: 'script', injectTo: 'head', children: script }]
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), initialMetaPlugin()],
})
