import React from 'react';
import { FeaturedLakesideCaseStudy } from './LakesideCaseStudy.jsx';
import { FeaturedCaseStudy } from './CaseStudy.jsx';
import { FeaturedBluebirdCaseStudy } from './BluebirdCaseStudy.jsx';
import { useReducedMotion } from './useReducedMotion.js';

const stories = [
  { name: 'Firelands United', Component: FeaturedCaseStudy },
  { name: 'Bluebird', Component: FeaturedBluebirdCaseStudy },
  { name: 'Lakeside Laundromat', Component: FeaturedLakesideCaseStudy }
];

export function CaseStudyCarousel() {
  const reduced = useReducedMotion();
  const root = React.useRef(null);
  const destination = React.useRef(0);
  const [active, setActive] = React.useState(0);
  const [phase, setPhase] = React.useState('idle');
  const [visible, setVisible] = React.useState(false);
  const [tabVisible, setTabVisible] = React.useState(true);

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .1 });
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
    if (reduced) { setActive(destination.current); setPhase('idle'); return; }
    const slide = root.current.querySelector('.is-active');
    const card = slide.querySelector('.case-card');
    const copy = slide.querySelector('.case-feature-copy');
    card.style.transform = 'none';
    const cardBox = card.getBoundingClientRect();
    const copyBox = copy.getBoundingClientRect();
    const stacked = copyBox.top >= cardBox.bottom;
    const animations = [];
    let frame;
    let cancelled = false;
    const animate = (element, frames, duration, easing = 'cubic-bezier(.22, 1, .36, 1)') => {
      const animation = element.animate(frames, { duration, easing, fill: 'both' });
      animations.push(animation);
      return animation.finished;
    };
    const trackMask = mode => {
      const c = card.getBoundingClientRect();
      const t = copy.getBoundingClientRect();
      const covered = Math.max(0, Math.min(t.width, (mode === 'exit' ? c.left : c.right) - t.left));
      copy.style.clipPath = `inset(0 0 0 ${covered}px)`;
      frame = requestAnimationFrame(() => trackMask(mode));
    };
    const run = async () => {
      try {
        if (phase === 'exit') {
          if (stacked) animations.push(copy.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 700, delay: 250, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'both' }));
          else trackMask('exit');
          await animate(card, [{ transform: 'translateX(0)' }, { transform: `translateX(${window.innerWidth - cardBox.left + 70}px)` }], 1100, 'cubic-bezier(.65, 0, .35, 1)');
          if (!cancelled) { setActive(destination.current); setPhase('enter'); }
        } else {
          copy.style.opacity = '0';
          await animate(card, [{ transform: `translateX(${-cardBox.right - 70}px)` }, { transform: 'translateX(0)' }], 800);
          if (cancelled) return;
          copy.style.opacity = '1';
          const offset = stacked ? -60 : cardBox.left - copyBox.left;
          const copyMotion = animate(copy, [{ transform: `translateX(${offset}px)`, opacity: stacked ? 0 : 1 }, { transform: 'translateX(0)', opacity: 1 }], 650);
          if (!stacked) trackMask('enter');
          await copyMotion;
          if (!cancelled) setPhase('idle');
        }
      } catch { /* Cancelling an animation during cleanup rejects its finished promise. */ }
    };
    run();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      card.style.removeProperty('transform');
      copy.style.removeProperty('clip-path');
      copy.style.removeProperty('opacity');
    };
  }, [phase, active, reduced]);

  React.useEffect(() => {
    if (!visible || !tabVisible || reduced || phase !== 'idle') return;
    const timer = setTimeout(() => select((active + 1) % stories.length), 10000);
    return () => clearTimeout(timer);
  }, [active, phase, visible, tabVisible, reduced, select]);

  return <div ref={root} className="case-carousel" role="region" aria-roledescription="carousel" aria-label="Client case studies">
    <div className="case-carousel-viewport" aria-live={reduced ? 'polite' : 'off'}>
      {stories.map(({ name, Component }, index) => <div key={name} className={`case-carousel-slide ${index === active ? `is-active is-${phase}` : ''}`}
        role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${stories.length}: ${name}`} aria-hidden={index !== active} inert={index !== active ? '' : undefined}>
        <Component />
      </div>)}
    </div>
    <div className="case-carousel-controls"><div className="case-carousel-dots">{stories.map(({ name }, index) => <button key={name} type="button" onClick={() => select(index)} disabled={phase !== 'idle'} aria-label={`Show ${name} case study`} aria-pressed={index === active}><span /></button>)}</div></div>
  </div>;
}
