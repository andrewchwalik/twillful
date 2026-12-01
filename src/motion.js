const clamp = value => Math.min(1, Math.max(0, value));
const mix = (from, to, progress) => from + (to - from) * progress;
const smootherstep = t => t * t * t * (t * (t * 6 - 15) + 10);

// A single continuous trajectory: the whole stack rises, then opens while still moving.
// No independently eased waypoints, timers, or layout changes during playback.
export function entranceFrames(end, belowFold, count = 180, responsive = false) {
  return Array.from({ length: count + 1 }, (_, index) => {
    if (index === count) return { offset: 1, opacity: 1, transform: finalCardTransform(end, responsive) };
    const time = index / count;
    const rise = 1 - Math.pow(1 - clamp(time / 0.82), 4);
    const spread = smootherstep(clamp((time - 0.28) / 0.72));
    const x = mix(-42, end.x, spread);
    const baseY = mix(belowFold, 0, rise) - 10 * Math.sin(Math.PI * spread);
    const baseScale = 0.88 + 0.12 * rise + 0.035 * Math.sin(Math.PI * rise);
    const y = baseY + end.y * spread;
    const scale = baseScale + ((end.scale ?? 1) - 1) * spread;
    const rotate = mix(0, end.rotate ?? 0, spread);
    const yaw = (end.yaw ?? 0) * spread;
    return {
      offset: time,
      opacity: clamp(time / 0.065),
      transform: responsive
        ? `translate3d(calc(-42px + (var(--pose-x) + 42px) * ${spread}), calc(${baseY}px + var(--pose-y) * ${spread}), 0) scale(calc(${baseScale} + (var(--pose-scale) - 1) * ${spread})) perspective(450px) rotateY(calc(var(--pose-yaw) * ${spread})) rotate(${rotate}deg)`
        : `translate3d(${x}px, ${y}px, 0) scale(${scale}) perspective(450px) rotateY(${yaw}deg) rotate(${rotate}deg)`
    };
  });
}

export const finalCardTransform = (end, responsive = false) => responsive
  ? 'translate3d(var(--pose-x), var(--pose-y), 0) scale(var(--pose-scale)) perspective(450px) rotateY(var(--pose-yaw)) rotate(0deg)'
  : `translate3d(${end.x}px, ${end.y}px, 0) scale(${end.scale ?? 1}) perspective(450px) rotateY(${end.yaw ?? 0}deg) rotate(${end.rotate ?? 0}deg)`;
