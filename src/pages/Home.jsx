import Hero from '../components/Hero.jsx'
import AboutSection from '../components/AboutSection.jsx'
import WorkSection from '../components/WorkSection.jsx'
import ContactSection from '../components/ContactSection.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { site } from '../data/site.js'
import { projects } from '../data/projects.js'

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero site={site} />
      <AboutSection site={site} />
      <WorkSection projects={projects} />
      <ContactSection site={site} />
      <SiteFooter site={site} />
    </main>
  )
}
