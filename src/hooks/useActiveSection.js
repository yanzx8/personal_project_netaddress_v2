import { useEffect, useState } from 'react'

const IDS = ['about', 'projects', 'contact']

/** 首页分区滚动高亮：以视口中部为判定带，返回当前进入该带的 section id；路径变化时重新绑定。 */
export function useActiveSection(pathname) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    setActive(null)
    if (typeof IntersectionObserver === 'undefined') return
    const sections = IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  return active
}
