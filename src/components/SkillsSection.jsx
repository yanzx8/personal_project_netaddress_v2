import Reveal from './Reveal.jsx'
import './SkillsSection.css'

export default function SkillsSection({ site }) {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="content-kicker">
        技能栈
      </h2>
      <Reveal className="skill-groups">
        {site.skills.map((group) => (
          <div key={group.group} className="skill-group">
            <h3 className="skill-group-name">{group.group}</h3>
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
      </Reveal>
    </section>
  )
}
