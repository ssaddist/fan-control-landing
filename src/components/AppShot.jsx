import './AppShot.css';

export default function AppShot({ src, alt, caption, eager = false, className = '' }) {
  return (
    <figure className={`app-shot ${className}`.trim()}>
      <div className="app-shot__frame">
        <img
          src={src}
          alt={alt}
          width="680"
          height="1224"
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          className="app-shot__img"
        />
      </div>
      {caption && <figcaption className="app-shot__caption">{caption}</figcaption>}
    </figure>
  );
}
