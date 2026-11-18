import Icon from '../components/Icon.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Requirements.css';

export default function Requirements() {
  const { requirements: r } = useContent();
  return (
    <section id="requirements" className="section" aria-labelledby="requirements-title">
      <div className="container split">
        <SectionHeading id="requirements-title" index={r.index} eyebrow={r.eyebrow} title={r.title} lead={r.lead} />
        <dl className="spec-table">
          {r.rows.map((row) => (
            <div
              key={row.value}
              className={`spec-table__row ${row.accent ? 'is-accent' : ''} ${row.negative ? 'is-negative' : ''} ${row.term ? '' : 'is-continued'}`}
            >
              <dt className="spec-table__term">{row.term}</dt>
              <dd className="spec-table__value">
                {row.negative && <Icon name="close" className="spec-table__icon" />}
                <span>
                  {row.value}
                  {row.note && <span className="spec-table__note">{row.note}</span>}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
