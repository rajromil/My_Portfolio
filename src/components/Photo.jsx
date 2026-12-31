export default function Photo({ src, caption, className = '' }) {
  return (
    <figure className={`photo ${className}`}>
      {src ? <img src={src} alt={caption} /> : <div className="empty">Photo to add</div>}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
