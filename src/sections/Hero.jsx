import Button from '../components/Button.jsx';
import AppShot from '../components/AppShot.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Hero.css';

export default function Hero() {
  const { hero, specs } = useContent();
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">{hero.kicker}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.title}
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>

          <div className="hero__actions">
            <Button href={hero.primaryCta.href} size="lg" icon="download">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost" size="lg" icon="github" iconEnd="arrowUpRight">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <p className="hero__download-note">{hero.downloadNote}</p>
        </div>

        <div className="hero__visual">
          <AppShot src={hero.screenshot.src} alt={hero.screenshot.alt} eager />
        </div>
      </div>

      <div className="container">
        <dl className="specs" aria-label={specs.label}>
          {specs.items.map((item) => (
            <div key={item.label} className="specs__item">
              <dt className="specs__label">{item.label}</dt>
              <dd className="specs__value">
                {item.value}
                <span className="specs__unit">{item.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
