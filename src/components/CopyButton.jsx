import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { useContent } from '../lib/i18n.jsx';
import './CopyButton.css';

const RESET_MS = 2000;

async function writeClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {}
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.className = 'visually-hidden';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('copy failed');
}

export default function CopyButton({ text, label, compact = false, className = '' }) {
  const { copyButton: t } = useContent();
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleClick() {
    clearTimeout(timer.current);
    try {
      await writeClipboard(text);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    timer.current = setTimeout(() => setStatus('idle'), RESET_MS);
  }

  const visible = { idle: t.idle, copied: t.copied, error: t.failed }[status];
  const announce = { idle: '', copied: t.announceCopied, error: t.announceFailed }[status];
  const icon = status === 'copied' ? 'check' : status === 'error' ? 'alert' : 'copy';

  return (
    <>
      <button
        type="button"
        className={`copy-btn copy-btn--${status} ${compact ? 'copy-btn--compact' : ''} ${className}`.trim()}
        onClick={handleClick}
        aria-label={label}
      >
        <Icon name={icon} className="copy-btn__icon" />
        {!compact && <span aria-hidden="true">{visible}</span>}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {announce}
      </span>
    </>
  );
}
