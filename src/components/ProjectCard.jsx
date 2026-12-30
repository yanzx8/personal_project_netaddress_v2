import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './ProjectCard.css'

export default function ProjectCard({ project, index }) {
  const href = `/projects/${project.slug}`

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Reveal as="article" className="project-card" delay={(index - 1) * 60}>
      <div className="project-card-inner" onPointerMove={handleMove}>
        <Link className="project-thumb" to={href} aria-label={`查看项目：${project.title}`}>
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            loading={index === 1 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </Link>
        <div className="project-info">
          <p className="project-meta">
            {project.category} · {project.year}
          </p>
          <h3 className="project-title">
            <Link to={href}>{project.title}</Link>
          </h3>
          <p className="project-summary">{project.summary}</p>
          <ul className="chips project-tags" aria-label="技术标签">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <Link className="project-more" to={href}>
            <span>查看项目</span>
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </Reveal>
  )
}
