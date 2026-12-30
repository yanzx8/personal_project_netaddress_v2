import { useEffect } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

/**
 * 全局手电筒背景层：鼠标在页面移动时把指针坐标写入 --spot-x / --spot-y；
 * 仅在精确指针设备且未开启减少动效时启用，其余情况保持静态深蓝底。
 */
export default function Spotlight() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement
    let frame = 0
    let x = 0
    let y = 0

    const apply = () => {
      frame = 0
      root.style.setProperty('--spot-x', `${x}px`)
      root.style.setProperty('--spot-y', `${y}px`)
      root.classList.add('spotlight-on')
    }

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
      root.classList.remove('spotlight-on')
    }
  }, [reduced])

  return <div className="spotlight" aria-hidden="true" />
}
