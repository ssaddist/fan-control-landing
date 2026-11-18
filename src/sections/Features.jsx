import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Features.css';

export default function Features() {
  const { features } = useContent();
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="container split">
        <SectionHeading
          id="features-title"
          index={features.index}
          eyebrow={features.eyebrow}
          title={features.title}
          lead={features.lead}
        />
        <ol className="features">
          {features.items.map((item, i) => (
            <li key={item.title} className="feature">
              <span className="feature__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="feature__title">{item.title}</h3>
              <p className="feature__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
