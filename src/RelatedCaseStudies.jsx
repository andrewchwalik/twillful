import React from 'react';

const studies = [
  { slug: 'lakeside-laundromat', client: 'Lakeside Laundromat', art: 'lakeside', title: 'A fresh start for Lakeside Laundromat.' },
  { slug: 'bluebird', client: 'Bluebird', art: 'bluebird', title: 'A better way to order at Bluebird.' },
  { slug: 'firelands-united', client: 'Firelands United', art: 'firelands', title: 'A custom home for Firelands United.' }
];

export function RelatedCaseStudies({ current }) {
  return studies.filter(study => study.slug !== current).map(study => (
    <div key={study.slug} className="case-more-work">
      <img src={`/assets/case-studies/${study.art}-art.webp`} alt="" width="960" height="960" loading="lazy" decoding="async" />
      <p>{study.title}</p>
      <a className="case-text-link" href={`/case-studies/${study.slug}/`} aria-label={`Read the ${study.client} case study`}>Read the case study →</a>
    </div>
  ));
}
