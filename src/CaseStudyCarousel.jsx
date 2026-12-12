import React from 'react';
import { FeaturedCaseStudy } from './CaseStudy.jsx';
import { FeaturedBluebirdCaseStudy } from './BluebirdCaseStudy.jsx';
import { useReducedMotion } from './useReducedMotion.js';

const stories = [
  { name: 'Firelands United', Component: FeaturedCaseStudy },
  { name: 'Bluebird', Component: FeaturedBluebirdCaseStudy }
];

export function CaseStudyCarousel() {
  const reduced = useReducedMotion();
  const root = React.useRef(null);
  const destination = React.useRef(0);
  const [active, setActive] = React.useState(0);
  const [phase, setPhase] = React.useState('idle');
  const [paused, setPaused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [tabVisible, setTabVisible] = React.useState(true);

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 });
    observer.observe(root.current);
    const update = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    update();
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  const select = React.useCallback(index => {
    if (index === active || phase !== 'idle') return;
    destination.current = index;
    if (reduced) setActive(index);
    else setPhase('exit');
  }, [active, phase, reduced]);

  React.useEffect(() => {
    if (phase === 'idle') return;
    const timer = setTimeout(() => {
      if (phase === 'exit') { setActive(destination.current); setPhase(reduced ? 'idle' : 'enter'); }
      else setPhase('idle');
    }, reduced ? 0 : 450);
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  React.useEffect(() => {
    if (paused || hovered || focused || !visible || !tabVisible || reduced || phase !== 'idle') return;
    const timer = setTimeout(() => select((active + 1) % stories.length), 8000);
    return () => clearTimeout(timer);
  }, [active, phase, paused, hovered, focused, visible, tabVisible, reduced, select]);

  return <div ref={root} className="case-carousel" role="region" aria-roledescription="carousel" aria-label="Client case studies"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="case-carousel-viewport" aria-live={paused || focused || reduced ? 'polite' : 'off'}>
      {stories.map(({ name, Component }, index) => <div key={name} className={`case-carousel-slide ${index === active ? `is-active is-${phase}` : ''}`}
        role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${stories.length}: ${name}`} aria-hidden={index !== active} inert={index !== active ? '' : undefined}>
        <Component />
      </div>)}
    </div>
    <div className="case-carousel-controls">
      <button type="button" onClick={() => select((active + stories.length - 1) % stories.length)} disabled={phase !== 'idle'} aria-label="Previous case study">←</button>
      <div className="case-carousel-dots">{stories.map(({ name }, index) => <button key={name} type="button" onClick={() => select(index)} disabled={phase !== 'idle'} aria-label={`Show ${name} case study`} aria-pressed={index === active}><span /></button>)}</div>
      <button type="button" onClick={() => select((active + 1) % stories.length)} disabled={phase !== 'idle'} aria-label="Next case study">→</button>
      {!reduced && <button type="button" className="case-carousel-pause" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume case study rotation' : 'Pause case study rotation'}>{paused ? 'Play' : 'Pause'}</button>}
    </div>
  </div>;
}
