import './ArchitectureDiagram.css'

export default function ArchitectureDiagram({ spec }) {
  return (
    <figure className="arch">
      <div className="arch-layers">
        {spec.layers.map((layer, index) => (
          <div key={index} className="arch-layer-group">
            <div className="arch-layer">
              <div className="arch-label">{layer.label}</div>
              <ul className="arch-nodes">
                {layer.nodes.map((node, nodeIndex) => (
                  <li
                    key={nodeIndex}
                    className={`arch-node${node.emphasis ? ' is-emphasis' : ''}`}
                  >
                    <span className="arch-node-title">{node.title}</span>
                    {node.note && <span className="arch-node-note">{node.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
            {index < spec.layers.length - 1 && (
              <svg
                className="arch-arrow"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 4v15M6 13l6 6 6-6" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <figcaption className="arch-caption">{spec.caption}</figcaption>
    </figure>
  )
}
