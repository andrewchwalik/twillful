import React from 'react';

// Keep the label outside the perspective plane so it stays upright and unclipped.
export function HeroCallout({ card, cardRefs, containerRef }) {
  const labelRef = React.useRef(null);
  React.useEffect(() => {
    if (!card) return;
    const label = labelRef.current;
    let frame;
    let until = performance.now() + 500;
    const position = () => {
      const element = cardRefs.current[card.key];
      if (!element || !label) return;
      const rect = element.getBoundingClientRect();
      const container = containerRef.current.getBoundingClientRect();
      const half = label.offsetWidth / 2;
      const center = rect.left + rect.width / 2 - container.left;
      label.style.left = `${Math.max(half + 12, Math.min(container.width - half - 12, center))}px`;
      label.style.top = `${rect.top - container.top - 14}px`;
      label.dataset.positioned = 'true';
      if (performance.now() < until) frame = requestAnimationFrame(position);
    };
    const follow = () => {
      cancelAnimationFrame(frame);
      until = performance.now() + 450;
      position();
    };
    position();
    window.addEventListener('resize', follow);
    window.addEventListener('scroll', follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', follow);
      window.removeEventListener('scroll', follow);
    };
  }, [card, cardRefs, containerRef]);

  return card ? <div key={card.key} ref={labelRef} className="hero-hover-pill" data-card-key={card.key} aria-hidden="true">{card.company}</div> : null;
}
