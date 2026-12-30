import AboutSection from '../components/AboutSection.jsx'
import WorkSection from '../components/WorkSection.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import ContactSection from '../components/ContactSection.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Icon from '../components/Icon.jsx'
import { site } from '../data/site.js'
import { projects } from '../data/projects.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import './Home.css'

const NAV = [
  { id: 'about', label: '关于' },
  { id: 'projects', label: '作品' },
  { id: 'contact', label: '联系' },
]

export default function Home() {
  const active = useActiveSection('/')

  return (
    <main id="main" className="home" tabIndex={-1}>
      <div className="home-layout">
        <aside className="home-aside">
          <div className="aside-inner">
            <div className="aside-head">
              <h1 className="aside-name">{site.name}</h1>
              <h2 className="aside-role">{site.title}</h2>
              <p className="aside-tagline">{site.tagline}</p>
              {site.resume.available && (
                <a
                  className="btn btn-sm aside-resume"
                  href={site.resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="download" size={14} />
                  <span>{site.resume.label}</span>
                </a>
              )}
            </div>

            <nav className="aside-nav" aria-label="页面分区">
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`aside-nav-link${active === item.id ? ' is-active' : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  <span className="aside-nav-line" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <ul className="aside-socials" aria-label="联系方式">
              {site.contacts.map((contact) => {
                const external = contact.href.startsWith('https://')
                return (
                  <li key={contact.label + contact.href}>
                    <a
                      href={contact.href}
                      aria-label={contact.label}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
                      <Icon name={contact.icon} size={20} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        <div className="home-main">
          <AboutSection site={site} />
          <WorkSection projects={projects} />
          <SkillsSection site={site} />
          <ContactSection site={site} />
          <SiteFooter site={site} />
        </div>
      </div>
    </main>
  )
}
