import AppShot from '../components/AppShot.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Gallery.css';

export default function Gallery() {
  const { gallery } = useContent();
  return (
    <section id="interface" className="section" aria-labelledby="interface-title">
      <div className="container">
        <div className="gallery__head">
          <SectionHeading
            id="interface-title"
            index={gallery.index}
            eyebrow={gallery.eyebrow}
            title={gallery.title}
            lead={gallery.lead}
          />
        </div>
        <ul className="gallery" aria-label={gallery.label}>
          {gallery.shots.map((shot) => (
            <li key={shot.src} className="gallery__item">
              <AppShot src={shot.src} alt={shot.alt} />
              <h3 className="gallery__title">{shot.title}</h3>
              <p className="gallery__text">{shot.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
