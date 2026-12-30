import './SiteFooter.css'

export default function SiteFooter({ site }) {
  return (
    <footer className="site-footer container">
      <p>Designed &amp; Built by {site.name}</p>
      <p className="site-footer-sub">用 React、Vite 与 ECharts 手工搭建，字体自托管。</p>
    </footer>
  )
}
