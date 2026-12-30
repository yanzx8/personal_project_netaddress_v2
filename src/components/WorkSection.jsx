import ProjectCard from './ProjectCard.jsx'
import './WorkSection.css'

export default function WorkSection({ projects }) {
  return (
    <section id="projects" className="work" aria-labelledby="work-title">
      <h2 id="work-title" className="content-kicker">
        作品
      </h2>
      <div className="work-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index + 1} />
        ))}
      </div>
    </section>
  )
}
