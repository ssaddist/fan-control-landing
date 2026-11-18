import { useMemo, useRef, useState } from 'react';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../lib/i18n.jsx';
import { SIM, simulate } from './modeSimulation.js';
import './Modes.css';

const W = 640;
const H = 260;
const PAD_TOP = 28;
const PAD_BOTTOM = 8;
const x = (t) => (t / SIM.duration) * W;
const yTemp = (temp) => PAD_TOP + (1 - (temp - SIM.tempMin) / (SIM.tempMax - SIM.tempMin)) * (H - PAD_TOP - PAD_BOTTOM);
const yRpm = (rpm) => PAD_TOP + (1 - rpm / SIM.rpmScaleMax) * (H - PAD_TOP - PAD_BOTTOM);

function ModeChart({ mode }) {
  const { modesSection } = useContent();
  const { temp, area, rpmLine } = useMemo(() => {
    const s = simulate(mode.id);
    const tempPts = s.map((p) => `${x(p.t).toFixed(1)},${yTemp(p.temp).toFixed(1)}`).join(' ');
    const rpmPts = s.map((p) => `${x(p.t).toFixed(1)},${yRpm(p.rpm).toFixed(1)}`);
    return {
      temp: tempPts,
      rpmLine: rpmPts.join(' '),
      area: `M0,${H} L${rpmPts.join(' L')} L${W},${H} Z`,
    };
  }, [mode.id]);

  const { chart } = modesSection;
  const gridLines = [0.25, 0.5, 0.75];

  return (
    <figure className="chart">
      <div className="chart__legend" aria-hidden="true">
        <span className="chart__key chart__key--temp">{chart.temp}</span>
        <span className="chart__key chart__key--fans">{chart.fans}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart__svg" role="img" aria-label={chart.ariaLabel(mode.label)}>
        <rect x={x(SIM.loadStart)} y="0" width={x(SIM.loadEnd) - x(SIM.loadStart)} height={H} className="chart__load" />
        <text x={x(SIM.loadStart) + 10} y="18" className="chart__load-label">
          {chart.load}
        </text>
        {gridLines.map((g) => (
          <line
            key={g}
            x1="0"
            x2={W}
            y1={PAD_TOP + g * (H - PAD_TOP)}
            y2={PAD_TOP + g * (H - PAD_TOP)}
            className="chart__grid"
          />
        ))}
        <g key={mode.id} className="chart__series">
          <path d={area} className="chart__area" />
          <polyline points={rpmLine} className="chart__rpm" />
          {mode.id === 'auto' && (
            <>
              <line x1="0" x2={W} y1={yTemp(SIM.threshold)} y2={yTemp(SIM.threshold)} className="chart__threshold" />
              <text x={W - 8} y={yTemp(SIM.threshold) - 8} className="chart__threshold-label">
                {chart.threshold}
              </text>
            </>
          )}
          <polyline points={temp} className="chart__temp" />
        </g>
      </svg>
      <div className="chart__axis" aria-hidden="true">
        <span>{chart.timeStart}</span>
        <span>{chart.timeEnd}</span>
      </div>
      <figcaption className="chart__caption">{mode.chartCaption}</figcaption>
    </figure>
  );
}

export default function Modes() {
  const { modes, modesSection } = useContent();
  const [active, setActive] = useState(1);
  const tabRefs = useRef([]);
  const mode = modes[active];

  function onKeyDown(event) {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next;
    if (event.key in keys) next = (active + keys[event.key] + modes.length) % modes.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = modes.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="modes" className="section" aria-labelledby="modes-title">
      <div className="container split">
        <div className="modes__aside">
          <SectionHeading
            id="modes-title"
            index={modesSection.index}
            eyebrow={modesSection.eyebrow}
            title={modesSection.title}
            lead={modesSection.lead}
          />
          <div
            className="modes__tabs"
            role="tablist"
            aria-orientation="vertical"
            aria-label={modesSection.tabsLabel}
            onKeyDown={onKeyDown}
          >
            {modes.map((m, index) => (
              <button
                key={m.id}
                ref={(el) => (tabRefs.current[index] = el)}
                type="button"
                role="tab"
                id={`mode-tab-${m.id}`}
                aria-selected={active === index}
                aria-controls="mode-panel"
                tabIndex={active === index ? 0 : -1}
                className="modes__tab"
                onClick={() => setActive(index)}
              >
                <span className="modes__tab-label">{m.label}</span>
                <span className="modes__tab-summary">{m.summary}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="mode-panel" role="tabpanel" aria-labelledby={`mode-tab-${mode.id}`} className="modes__panel">
          <p key={mode.id} className="modes__desc">
            {mode.description}
          </p>
          <ModeChart mode={mode} />
        </div>
      </div>
    </section>
  );
}
