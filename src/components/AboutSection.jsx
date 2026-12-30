import Reveal from './Reveal.jsx'
import './AboutSection.css'

export default function AboutSection({ site }) {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title" className="content-kicker">
        关于
      </h2>

      <Reveal className="about-text">
        {site.bio.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <dl className="about-facts">
          {site.facts.map((fact) => (
            <div key={fact.label} className="fact-row">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
