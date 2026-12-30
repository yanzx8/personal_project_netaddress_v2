import { useEffect, useState } from 'react'

/** 跟踪页面滚动方向与是否接近顶部；位移小于 threshold 时不改变方向，避免抖动。 */
export function useScrollDirection(threshold = 10) {
  const [direction, setDirection] = useState('up')
  const [atTop, setAtTop] = useState(true)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setAtTop(y < 50)
      if (Math.abs(y - lastY) < threshold) return
      setDirection(y > lastY ? 'down' : 'up')
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return { direction, atTop }
}
