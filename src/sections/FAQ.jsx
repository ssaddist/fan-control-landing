import Accordion from '../components/Accordion.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../lib/i18n.jsx';

export default function FAQ() {
  const { faq } = useContent();
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container split">
        <SectionHeading id="faq-title" index={faq.index} eyebrow={faq.eyebrow} title={faq.title} />
        <Accordion items={faq.items} />
      </div>
    </section>
  );
}
