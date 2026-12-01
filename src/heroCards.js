import { siteProjects } from './projects.js';

// Cards share a horizontal centerline; perspective and scale form the concave arc.
const slots = [
  ['a', 'lakeside', -810, 1.95, 40],
  ['b', 'bluebird', -535, 1.32, 30],
  ['caption', 'captionLab', -305, 1.05, 18],
  ['c', 'sweatyThumb', -100, 1, 5],
  ['wash', 'wash', 100, 1, -5],
  ['d', 'firelands', 305, 1.05, -18],
  ['personal', 'personal', 535, 1.32, -30],
  ['lead', 'adamh', 810, 1.95, -40]
];

const center = (slots.length - 1) / 2;

export const heroCards = slots.map(([key, project, x, scale, yaw], index) => ({
  key,
  ...siteProjects[project],
  className: `hero-card hero-card--${key}`,
  style: {
    '--card-x': `${x}px`,
    '--card-y': '0px',
    '--card-scale': scale,
    '--card-yaw': `${yaw}deg`,
    '--compact-x': `${(index - center) * 165}px`,
    '--compact-scale': 1 + Math.max(0, Math.abs(index - center) - 0.5) * 0.035,
    '--compact-yaw': `${(center - index) * 6}deg`
  },
  motion: { end: { x, y: 0, scale, yaw, rotate: 0 } }
}));

export const heroImageSizes = '(max-width: 639px) 90px, (max-width: 1023px) 180px, 360px';
