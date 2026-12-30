import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SealMark from './SealMark.jsx'
import Icon from './Icon.jsx'
import { site } from '../data/site.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { useScrollDirection } from '../hooks/useScrollDirection.js'
import './SiteHeader.css'

const NAV_ITEMS = [
  { key: 'about', num: '01', label: '关于', to: '/#about' },
  { key: 'projects', num: '02', label: '作品', to: '/#projects' },
  { key: 'contact', num: '03', label: '联系', to: '/#contact' },
]

export default function SiteHeader() {
  const location = useLocation()
  const sectionActive = useActiveSection(location.pathname)
  const { direction, atTop } = useScrollDirection()
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const initial = Array.from(site.name || '')[0] || '·'

  const isHome = location.pathname === '/'
  const activeKey = isHome
    ? sectionActive
    : location.pathname.startsWith('/projects/')
      ? 'projects'
      : null
  const hidden = !reduced && direction === 'down' && !atTop && !open

  useEffect(() => {
    setOpen(false)
  }, [location.key])

  useEffect(() => {
    if (!open) return
    const onKeydown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeydown)
    return () => window.removeEventListener('keydown', onKeydown)
  }, [open])

  // 首页使用左右分栏（左侧固定信息与分区导航），不渲染顶栏
  if (isHome) return null

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <nav className="header-inner container" aria-label="主导航">
        <Link className="brand" to="/" aria-label="返回首页">
          <SealMark text={initial} size={40} />
        </Link>

        <div id="site-nav" className={`header-nav${open ? ' is-open' : ''}`}>
          <ol className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  className={`nav-link${activeKey === item.key ? ' is-active' : ''}`}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={activeKey === item.key ? 'location' : undefined}
                >
                  <span className="nav-num">{item.num}.</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
          {site.resume.available && (
            <a
              className="btn btn-sm header-resume"
              href={site.resume.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              简历
            </a>
          )}
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </nav>
    </header>
  )
}
