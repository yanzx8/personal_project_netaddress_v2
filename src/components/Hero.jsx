import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import './Hero.css'

export default function Hero({ site }) {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (reduced) {
      setMounted(true)
      return
    }
    const timer = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(timer)
  }, [reduced])

  return (
    <section className={`hero container${mounted ? ' is-mounted' : ''}`} aria-labelledby="hero-title">
      <p className="hero-greeting hero-item">你好，我是</p>
      <h1 id="hero-title" className="hero-name hero-item">
        {site.name}
      </h1>
      <h2 className="hero-title hero-item">{site.title}</h2>
      <p className="hero-desc hero-item">
        {site.tagline}
        {site.bio[0] ? ` ${site.bio[0]}` : ''}
      </p>
      <div className="hero-actions hero-item">
        <Link className="btn" to="/#projects">
          查看我的作品
        </Link>
        {site.resume.available && (
          <a
            className="btn btn-ghost"
            href={site.resume.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="download" size={16} />
            <span>{site.resume.label}</span>
          </a>
        )}
      </div>
    </section>
  )
}
