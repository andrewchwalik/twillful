import React from 'react';
import { projectCardCallout, calloutRotation } from './calloutGeometry.js';

// A separate overlay avoids clipping while matching the card's perspective plane.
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
      const style = getComputedStyle(element);
      const yaw = parseFloat(style.getPropertyValue('--pose-yaw')) || 0;
      const pose = typeof DOMMatrixReadOnly !== 'undefined' && element.offsetWidth
        ? projectCardCallout(new DOMMatrixReadOnly(style.transform), element.offsetWidth, element.offsetHeight)
        : { x: rect.width / 2, y: 0, width: rect.width, tilt: 0 };
      const scale = pose.width ? rect.width / pose.width : 1;
      const half = label.offsetWidth / 2;
      const center = rect.left + pose.x * scale - container.left;
      label.style.left = `${Math.max(half + 12, Math.min(container.width - half - 12, center))}px`;
      label.style.top = `${rect.top + pose.y * scale - container.top - 14}px`;
      label.style.setProperty('--callout-yaw', `${yaw}deg`);
      label.style.setProperty('--callout-tilt', `${calloutRotation(pose.tilt, yaw, label.offsetHeight)}deg`);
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
