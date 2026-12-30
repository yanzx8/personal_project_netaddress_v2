export default function SealMark({ text, size = 40 }) {
  return (
    <span
      className="seal-mark"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.48) }}
      aria-hidden="true"
    >
      {text}
    </span>
  )
}
