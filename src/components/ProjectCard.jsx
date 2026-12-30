import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './ProjectCard.css'

export default function ProjectCard({ project, index }) {
  const href = `/projects/${project.slug}`

  return (
    <Reveal as="article" className="project-row" delay={(index - 1) * 60}>
      <Link className="project-thumb" to={href} aria-label={`查看项目：${project.title}`}>
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          loading={index === 1 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </Link>
      <div className="project-info">
        <h3 className="project-title">
          <Link to={href}>
            <span>{project.title}</span>
            <Icon name="arrow-up-right" size={16} />
          </Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="chips project-tags" aria-label="技术标签">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="project-meta">
          {project.category} · {project.year}
        </p>
      </div>
    </Reveal>
  )
}
