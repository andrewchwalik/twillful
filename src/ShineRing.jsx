import React from 'react';

// Fine, overlapping strokes form a soft green-to-gold-to-ivory glint.
// Every stroke travels the same distance in five seconds, including around corners.
const stops = [
  [0, [82, 115, 50], 0],
  [.45, [82, 115, 50], .28],
  [.72, [217, 193, 132], .7],
  [.9, [255, 251, 233], 1],
  [1, [255, 251, 233], 0]
];
const glint = Array.from({ length: 32 }, (_, index) => {
  const t = index / 31;
  const right = stops.findIndex(stop => stop[0] >= t);
  const a = stops[Math.max(0, right - 1)], b = stops[right];
  const mix = a === b ? 0 : (t - a[0]) / (b[0] - a[0]);
  const color = a[1].map((value, channel) => Math.round(value + (b[1][channel] - value) * mix));
  return { color: `rgb(${color.join(',')})`, opacity: a[2] + (b[2] - a[2]) * mix, offset: -index * .6 };
});

export function ShineRing() {
  return <svg className="hire-team-ring" viewBox="0 0 200 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    {glint.map((segment, index) => <rect key={index} x="2" y="2" width="196" height="52" rx="26" pathLength="100"
      stroke={segment.color} style={{ opacity: segment.opacity, '--shine-offset': `${segment.offset}px` }} />)}
  </svg>;
}
