import Icon from './Icon.jsx'
import { site } from '../data/site.js'
import './SideRails.css'

const mailContact = site.contacts.find((contact) => contact.href.startsWith('mailto:'))
const socials = site.contacts.filter((contact) => !contact.href.startsWith('mailto:'))

export default function SideRails() {
  return (
    <>
      {socials.length > 0 && (
        <aside className="side-rail side-rail-left" aria-label="社交链接">
          <ul className="rail-list">
            {socials.map((contact) => (
              <li key={contact.label + contact.href}>
                <a
                  className="rail-link"
                  href={contact.href}
                  aria-label={contact.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={contact.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {mailContact && (
        <aside className="side-rail side-rail-right" aria-label="邮箱">
          <a className="rail-mail" href={mailContact.href}>
            {mailContact.value}
          </a>
        </aside>
      )}
    </>
  )
}
