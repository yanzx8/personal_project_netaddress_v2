import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './ContactSection.css'

export default function ContactSection({ site }) {
  const lead = site.contacts.find((contact) => contact.href.startsWith('mailto:')) || site.contacts[0]
  const others = site.contacts.filter((contact) => contact.href !== lead.href)

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <h2 className="content-kicker">联系</h2>
      <Reveal className="contact-inner">
        <h3 id="contact-title" className="contact-title">
          保持联系
        </h3>
        <p className="contact-text">
          如果你对我的项目或经历感兴趣，欢迎发邮件交流，或者通过下面的方式找到我。
        </p>
        <div className="contact-actions">
          <a className="btn contact-mail" href={lead.href}>
            <Icon name={lead.icon} size={18} />
            <span>{lead.value}</span>
          </a>
          {site.resume.available && (
            <a
              className="btn btn-ghost"
              href={site.resume.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="download" size={16} />
              <span>{site.resume.label}</span>
            </a>
          )}
        </div>
        {others.length > 0 && (
          <ul className="contact-links">
            {others.map((contact) => {
              const external = contact.href.startsWith('https://')
              return (
                <li key={contact.label + contact.href}>
                  <a
                    className="contact-link"
                    href={contact.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                  >
                    <Icon name={contact.icon} size={18} />
                    <span>{contact.label}</span>
                    <span className="contact-value">{contact.value}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </Reveal>
    </section>
  )
}
