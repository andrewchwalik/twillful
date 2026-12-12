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
    let cancelled = false;
    const animate = (element, frames, duration, easing = 'cubic-bezier(.22, 1, .36, 1)', startTime) => {
      const animation = element.animate(frames, { duration, easing, fill: 'both' });
      if (startTime != null) animation.startTime = startTime;
      animations.push(animation);
      return animation.finished;
    };
    const run = async () => {
      try {
        if (phase === 'exit') {
          const distance = window.innerWidth - cardBox.left + 70;
          const startTime = document.timeline.currentTime;
          const easing = 'cubic-bezier(.65, 0, .35, 1)';
          // Erase behind the leading edge, safely inside the card's rounded corner.
          // Both effects share a timeline, so the mask cannot lag behind the card.
          const firstContact = Math.max(0, copyBox.left - cardBox.right + 24);
          const fullyCovered = firstContact + copyBox.width;
          const frames = stacked
            ? [{ offset: 0, clipPath: 'inset(0 0 0 0%)' }, { offset: .3, clipPath: 'inset(0 0 0 0%)' }, { offset: 1, clipPath: 'inset(0 0 0 100%)' }]
            : [{ offset: 0, clipPath: 'inset(0 0 0 0%)' }, { offset: firstContact / distance, clipPath: 'inset(0 0 0 0%)' }, { offset: fullyCovered / distance, clipPath: 'inset(0 0 0 100%)' }, { offset: 1, clipPath: 'inset(0 0 0 100%)' }];
          await Promise.all([
            animate(copy, frames, 1100, easing, startTime),
            animate(card, [{ transform: 'translateX(0)' }, { transform: `translateX(${distance}px)` }], 1100, easing, startTime)
          ]);
          if (!cancelled) { setActive(destination.current); setPhase('enter'); }
        } else {
          copy.style.opacity = '0';
          await animate(card, [{ transform: `translateX(${-cardBox.right - 70}px)` }, { transform: 'translateX(0)' }], 800);
          if (cancelled) return;
          // Reveal beneath the opaque card, not at an exposed clipping edge.
          // The inset only prevents wider text from leaking past the card's left side.
          const travel = copyBox.right - cardBox.right + 24;
          const initialInset = Math.max(0, cardBox.left + 24 - (copyBox.left - travel));
          const frames = stacked
            ? [{ transform: 'translateX(-60px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }]
            : [
                { offset: 0, transform: `translateX(${-travel}px)`, clipPath: `inset(0 0 0 ${initialInset}px)`, opacity: 1 },
                { offset: initialInset / travel, transform: `translateX(${initialInset - travel}px)`, clipPath: 'inset(0 0 0 0px)', opacity: 1 },
                { offset: 1, transform: 'translateX(0)', clipPath: 'inset(0 0 0 0px)', opacity: 1 }
              ];
          await animate(copy, frames, 750);
          if (!cancelled) setPhase('idle');
        }
      } catch { /* Cancelling an animation during cleanup rejects its finished promise. */ }
    };
    run();
    return () => {
      cancelled = true;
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
