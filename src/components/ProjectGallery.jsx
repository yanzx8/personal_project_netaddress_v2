import './ProjectGallery.css'

export default function ProjectGallery({ items }) {
  if (!items.length) return null
  return (
    <div className="gallery">
      {items.map((item, index) => (
        <figure key={item.src} className="gallery-item">
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            style={{ aspectRatio: item.ratio || '16/9' }}
          />
          <figcaption className="gallery-caption">
            <span className="gallery-num">{String(index + 1).padStart(2, '0')}</span>
            <span>{item.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
