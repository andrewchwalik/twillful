import { siteProjects } from './projects.js';

// Cards share a horizontal centerline; perspective and scale form the concave arc.
const slots = [
  ['a', 'lakeside', -676, 1.95, 40],
  ['b', 'bluebird', -402, 1.32, 30],
  ['caption', 'captionLab', -192, 1.05, 18],
  ['c', 'sweatyThumb', 0, 1, 0],
  ['d', 'firelands', 192, 1.05, -18],
  ['personal', 'personal', 402, 1.32, -30],
  ['lead', 'adamh', 676, 1.95, -40]
];

export const heroCards = slots.map(([key, project, x, scale, yaw], index) => ({
  key,
  ...siteProjects[project],
  className: `hero-card hero-card--${key}`,
  style: {
    '--card-x': `${x}px`,
    '--card-y': '0px',
    '--card-scale': scale,
    '--card-yaw': `${yaw}deg`,
    '--compact-x': `${(index - 3) * 165}px`,
    '--compact-scale': 1 + Math.abs(index - 3) * 0.035,
    '--compact-yaw': `${(3 - index) * 6}deg`
  },
  motion: { end: { x, y: 0, scale, yaw, rotate: 0 } }
}));

export const heroImageSizes = '(max-width: 639px) 90px, (max-width: 1023px) 180px, 360px';
