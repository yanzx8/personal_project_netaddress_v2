import ProjectCard from './ProjectCard.jsx'
import './WorkSection.css'

export default function WorkSection({ projects }) {
  return (
    <section id="projects" className="section container work" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">
        <span className="section-num">02.</span>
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
