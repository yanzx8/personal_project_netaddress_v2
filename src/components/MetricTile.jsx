import './MetricTile.css'

export default function MetricTile({ metric, index }) {
  return (
    <div className="metric-tile">
      <span className="metric-index">{String(index).padStart(2, '0')}</span>
      <p className="metric-value">
        <span className="metric-number">{metric.value}</span>
        <span className="metric-unit">{metric.unit}</span>
      </p>
      <p className="metric-label">{metric.label}</p>
      {metric.note && <p className="metric-note">{metric.note}</p>}
    </div>
  )
}
