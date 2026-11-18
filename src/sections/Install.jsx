import Button from '../components/Button.jsx';
import CopyButton from '../components/CopyButton.jsx';
import Icon from '../components/Icon.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Install.css';

function Terminal({ title, commands, copyLabel }) {
  return (
    <div className="terminal">
      <div className="terminal__bar">
        <span className="terminal__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="terminal__title">{title}</span>
        <CopyButton text={commands.join('\n')} label={copyLabel} />
      </div>
      <pre className="terminal__body" tabIndex={0}>
        <code>
          {commands.map((cmd) => (
            <span key={cmd} className="terminal__line">
              {cmd}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export default function Install() {
  const { install } = useContent();
  return (
    <section id="install" className="section" aria-labelledby="install-title">
      <div className="container split">
        <SectionHeading
          id="install-title"
          index={install.index}
          eyebrow={install.eyebrow}
          title={install.title}
          lead={install.lead}
        />

        <div className="install">
          <div className="download">
            <div className="download__body">
              <h3 className="download__title">{install.download.title}</h3>
              <p className="download__text">{install.download.text}</p>
            </div>
            <div className="download__actions">
              <Button href={install.download.href} size="lg" icon="download">
                {install.download.button}
              </Button>
              <p className="download__note">
                {install.download.note}
                <span aria-hidden="true"> · </span>
                <a href={install.download.releases.href} className="download__link">
                  {install.download.releases.label}
                </a>
              </p>
            </div>
          </div>

          <h3 className="install__subtitle">{install.sourceTitle}</h3>
          <ol className="steps">
            {install.steps.map((step, i) => (
              <li key={step.title} className="step">
                <span className="step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="step__body">
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__text">{step.text}</p>
                  {step.command && (
                    <div className="inline-cmd">
                      <code>{step.command}</code>
                      <CopyButton text={step.command} label={step.copyLabel} compact />
                    </div>
                  )}
                  {step.commands && (
                    <Terminal title={step.terminalTitle} commands={step.commands} copyLabel={step.copyLabel} />
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="install__note" role="note">
            <Icon name="alert" className="install__note-icon" />
            <div>
              <h3 className="install__note-title">{install.gatekeeper.title}</h3>
              <p>{install.gatekeeper.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
