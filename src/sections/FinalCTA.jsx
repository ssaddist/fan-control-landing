import Button from '../components/Button.jsx';
import { useContent } from '../lib/i18n.jsx';
import './FinalCTA.css';

export default function FinalCTA() {
  const { finalCta } = useContent();
  return (
    <section className="section final-cta" aria-labelledby="final-cta-title">
      <div className="container final-cta__inner">
        <h2 id="final-cta-title" className="final-cta__title">
          {finalCta.title}
        </h2>
        <p className="final-cta__text">{finalCta.text}</p>
        <div className="final-cta__actions">
          <Button href={finalCta.primary.href} size="lg" icon="download">
            {finalCta.primary.label}
          </Button>
          <Button href={finalCta.secondary.href} variant="secondary" size="lg" icon="github">
            {finalCta.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
