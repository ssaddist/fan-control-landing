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
          eyebrow={features.eyebrow}
          title={features.title}
          lead={features.lead}
        />
        <ul className="features">
          {features.items.map((item) => (
            <li key={item.title} className="feature">
              <h3 className="feature__title">{item.title}</h3>
              <p className="feature__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
