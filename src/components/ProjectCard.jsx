import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './ProjectCard.css'

export default function ProjectCard({ project, index }) {
  const href = `/projects/${project.slug}`
  const topMetrics = project.metrics.slice(0, 3)

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Reveal as="article" className={`project-card${index % 2 === 0 ? ' is-flipped' : ''}`}>
      <div className="project-media">
        <Link className="project-cover" to={href} aria-label={`查看项目：${project.title}`}>
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            loading={index === 1 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </Link>
      </div>

      <div className="project-body" onPointerMove={handleMove}>
        <p className="project-overline">
          <span>
            {project.category} · {project.year}
          </span>
          <span className="project-no">图号 {project.index}</span>
        </p>
        <h3 className="project-title">
          <Link to={href}>{project.title}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        {topMetrics.length > 0 && (
          <dl className="project-metrics">
            {topMetrics.map((metric) => (
              <div key={metric.label} className="project-metric">
                <dt>{metric.label}</dt>
                <dd>
                  {metric.value}
                  <span>{metric.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="tags project-tags" aria-label="技术标签">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Link className="project-more" to={href}>
          <span>查看项目</span>
          <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </Reveal>
  )
}
