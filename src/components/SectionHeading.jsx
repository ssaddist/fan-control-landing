import './SectionHeading.css';

export default function SectionHeading({ id, index, eyebrow, title, lead }) {
  return (
    <div className="section-heading">
      {eyebrow && (
        <p className="section-heading__eyebrow">
          {index && <span className="section-heading__index">{index}</span>}
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </div>
  );
}
