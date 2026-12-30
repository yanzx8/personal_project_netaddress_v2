import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Spotlight from './components/Spotlight.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import SideRails from './components/SideRails.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import { resolvePathMeta } from './seo.js'

const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'))

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** 路由变化后恢复滚动：带 hash 时等待目标元素出现并滚动，否则回到顶部。 */
function ScrollManager() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      let cancelled = false
      const start = Date.now()
      const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
      const tryScroll = () => {
        if (cancelled) return
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' })
        } else if (Date.now() - start < 1000) {
          requestAnimationFrame(tryScroll)
        }
      }
      tryScroll()
      return () => {
        cancelled = true
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.key, location.hash])
  return null
}

function setMeta(attr, key, content) {
  let meta = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attr, key)
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

function MetaSync() {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, description } = resolvePathMeta(pathname)
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <MetaSync />
      <Spotlight />
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <SiteHeader />
      <SideRails />
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={null}>
                <ProjectDetail />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
