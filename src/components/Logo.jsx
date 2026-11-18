import './Logo.css';

const ARC = 'M5.64 18.36 A9 9 0 1 1 18.36 18.36';

export default function Logo({ size = 24, label, className = '' }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`logo ${className}`.trim()} {...a11y}>
      <path d={ARC} className="logo__arc" />
      <path d="M12 12 8.2 8.2" className="logo__needle" />
      <circle cx="19.63" cy="7.23" r="2.4" className="logo__dot" />
    </svg>
  );
}
