import { siteProjects } from './projects.js';

// Cards share a horizontal centerline; perspective and scale form the concave arc.
const slots = [
  ['a', 'lakeside', -810, 1.95, 40],
  ['b', 'bluebird', -535, 1.32, 30],
  ['c', 'sweatyThumb', -260, 1.05, 14],
  ['wash', 'wash', 0, 1, 0],
  ['d', 'firelands', 260, 1.05, -14],
  ['foldover', 'foldover', 535, 1.32, -30],
  ['lead', 'adamh', 810, 1.95, -40]
];

export const mobileHeroKeys = ['a', 'b', 'd', 'lead'];
const mobileCenter = (mobileHeroKeys.length - 1) / 2;

export const heroCards = slots.map(([key, project, x, scale, yaw]) => ({
  key,
  ...siteProjects[project],
  mobileVisible: mobileHeroKeys.includes(key),
  className: `hero-card hero-card--${key}`,
  style: {
    '--card-x': `${x}px`,
    '--card-y': '0px',
    '--card-scale': scale,
    '--card-yaw': `${yaw}deg`,
    '--compact-x': `${(mobileHeroKeys.indexOf(key) - mobileCenter) * 180}px`,
    '--compact-scale': 1 + Math.max(0, Math.abs(mobileHeroKeys.indexOf(key) - mobileCenter) - 0.5) * 0.07,
    '--compact-yaw': `${(mobileCenter - mobileHeroKeys.indexOf(key)) * 8}deg`
  },
  motion: { end: { x, y: 0, scale, yaw, rotate: 0 } }
}));

export const heroImageSizes = '(max-width: 639px) 120px, (max-width: 1023px) 180px, 360px';
