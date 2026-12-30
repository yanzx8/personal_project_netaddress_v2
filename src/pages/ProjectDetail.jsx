import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ArchitectureDiagram from '../components/ArchitectureDiagram.jsx'
import ProjectGallery from '../components/ProjectGallery.jsx'
import MetricTile from '../components/MetricTile.jsx'
import EChart from '../components/EChart.jsx'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import NotFound from './NotFound.jsx'
import { site } from '../data/site.js'
import { getAdjacentProjects, getProjectBySlug } from '../data/projects.js'
import './ProjectDetail.css'

function SectionHead({ id, num, children }) {
  return (
    <Reveal as="h2" id={id} className="section-title">
      <span className="section-num">{num}.</span>
      {children}
    </Reveal>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = getProjectBySlug(slug)
  const adjacent = getAdjacentProjects(slug)

  useEffect(() => {
    if (!project) return
    const onKeydown = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      if (event.key === 'ArrowLeft' && adjacent.prev) {
        event.preventDefault()
        navigate(`/projects/${adjacent.prev.slug}`)
      } else if (event.key === 'ArrowRight' && adjacent.next) {
        event.preventDefault()
        navigate(`/projects/${adjacent.next.slug}`)
      }
    }
    window.addEventListener('keydown', onKeydown)
    return () => window.removeEventListener('keydown', onKeydown)
  }, [project, adjacent.prev, adjacent.next, navigate])

  if (!project) return <NotFound />

  const numbers = {}
  let counter = 0
  const nextNum = () => String(++counter).padStart(2, '0')
  if (project.gallery.length) numbers.gallery = nextNum()
  numbers.background = nextNum()
  numbers.architecture = nextNum()
  if (project.metrics.length || project.charts.length) numbers.results = nextNum()
  numbers.takeaways = nextNum()

  const meta = [
    ['角色', project.role],
    ['时间', project.duration],
    ['分类', project.category],
    ['年份', project.year],
  ]

  return (
    <main id="main" className="project-page" tabIndex={-1}>
      <article>
        <header className="project-hero container">
          <Link className="project-back" to="/#projects">
            <Icon name="arrow-left" size={16} />
            <span>返回作品</span>
          </Link>
          <div className="hero-top">
            <span className="hero-index">No. {project.index}</span>
            {project.sample && <span className="sample-badge">示例内容 · 待替换</span>}
          </div>
          <h1 className="hero-title">{project.title}</h1>
          <p className="hero-subtitle">{project.subtitle}</p>
          <ul className="tags hero-tags" aria-label="技术标签">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {(project.links.demo || project.links.repo) && (
            <div className="hero-links">
              {project.links.demo && (
                <a
                  className="btn btn-ghost btn-sm"
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="arrow-up-right" size={16} />
                  <span>在线演示</span>
                </a>
              )}
              {project.links.repo && (
                <a
                  className="btn btn-ghost btn-sm"
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="arrow-up-right" size={16} />
                  <span>仓库</span>
                </a>
              )}
            </div>
          )}
          <dl className="meta-grid">
            {meta.map(([label, value]) => (
              <div key={label} className="meta-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <figure className="hero-cover">
            <img src={project.cover.src} alt={project.cover.alt} decoding="async" />
          </figure>
        </header>

        {project.gallery.length > 0 && (
          <section className="section container" aria-labelledby="sec-gallery">
            <SectionHead id="sec-gallery" num={numbers.gallery}>
              界面截图
            </SectionHead>
            <ProjectGallery items={project.gallery} />
          </section>
        )}

        <section className="section container" aria-labelledby="sec-background">
          <SectionHead id="sec-background" num={numbers.background}>
            背景与思路
          </SectionHead>
          <div className="background-grid">
            <Reveal className="background-text">
              {project.background.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>
            <ol className="approach-list">
              {project.approach.map((item, index) => (
                <Reveal as="li" key={item.title} className="approach-item" delay={index * 60}>
                  <span className="approach-num">{String(index + 1).padStart(2, '0')}</span>
                  <div className="approach-body">
                    <h3 className="approach-title">{item.title}</h3>
                    <p className="approach-text">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="section container" aria-labelledby="sec-architecture">
          <SectionHead id="sec-architecture" num={numbers.architecture}>
            技术架构
          </SectionHead>
          <Reveal>
            <ArchitectureDiagram spec={project.architecture} />
          </Reveal>
        </section>

        {(project.metrics.length > 0 || project.charts.length > 0) && (
          <section className="section container" aria-labelledby="sec-results">
            <SectionHead id="sec-results" num={numbers.results}>
              量化成果
            </SectionHead>
            {project.metrics.length > 0 && (
              <div className="metrics-grid">
                {project.metrics.map((metric, index) => (
                  <Reveal key={metric.label + index} delay={index * 60}>
                    <MetricTile metric={metric} index={index + 1} />
                  </Reveal>
                ))}
              </div>
            )}
            {project.charts.length > 0 && (
              <div className="charts">
                {project.charts.map((chart) => (
                  <Reveal key={chart.id} id={chart.id} className="chart-block">
                    <div className="chart-head">
                      <h3 className="chart-title">{chart.title}</h3>
                      {chart.note && <p className="chart-note">{chart.note}</p>}
                    </div>
                    <EChart spec={chart} />
                  </Reveal>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="section container" aria-labelledby="sec-takeaways">
          <SectionHead id="sec-takeaways" num={numbers.takeaways}>
            复盘
          </SectionHead>
          <ol className="takeaways-list">
            {project.takeaways.map((item, index) => (
              <Reveal as="li" key={index} className="takeaway-item" delay={index * 60}>
                <span className="takeaway-num">{String(index + 1).padStart(2, '0')}</span>
                <p className="takeaway-text">{item}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {adjacent.prev && adjacent.next && (
          <nav className="container pager" aria-label="项目切换">
            <Link className="pager-link pager-prev" to={`/projects/${adjacent.prev.slug}`}>
              <span className="pager-label">
                <Icon name="arrow-left" size={16} />
                <span>上一个</span>
              </span>
              <span className="pager-title">{adjacent.prev.title}</span>
            </Link>
            <Link className="pager-link pager-next" to={`/projects/${adjacent.next.slug}`}>
              <span className="pager-label">
                <span>下一个</span>
                <Icon name="arrow-right" size={16} />
              </span>
              <span className="pager-title">{adjacent.next.title}</span>
            </Link>
          </nav>
        )}
      </article>
      <SiteFooter site={site} />
    </main>
  )
}
