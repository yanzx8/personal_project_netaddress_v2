import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import './NotFound.css'

export default function NotFound() {
  return (
    <main id="main" className="container not-found" tabIndex={-1}>
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <p className="not-found-label">ERROR — 404</p>
      <h1 className="not-found-title">页面未找到</h1>
      <p className="not-found-text">页面不存在或项目已下线。</p>
      <Link className="btn btn-ghost not-found-link" to="/">
        <Icon name="arrow-left" size={16} />
        <span>返回首页</span>
      </Link>
    </main>
  )
}
