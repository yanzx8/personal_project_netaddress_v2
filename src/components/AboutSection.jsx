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

      <Reveal className="about-skills" delay={60}>
        <h3 className="skills-title">技能栈</h3>
        <div className="skill-groups">
          {site.skills.map((group) => (
            <div key={group.group} className="skill-group">
              <h4 className="skill-group-name">{group.group}</h4>
              <ul className="skill-items">
                {group.items.map((item) => (
                  <li key={item.name} className="skill-item">
                    <span className="skill-name">{item.name}</span>
                    {item.note && <span className="skill-note">{item.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
