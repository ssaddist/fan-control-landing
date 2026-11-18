import Icon from './Icon.jsx';
import './Button.css';

export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconEnd,
  className = '',
  children,
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      {icon && <Icon name={icon} className="btn__icon" />}
      <span>{children}</span>
      {iconEnd && <Icon name={iconEnd} className="btn__icon" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
