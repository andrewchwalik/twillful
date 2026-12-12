import React from 'react';

export function CaseStudyCard({ study }) {
  return <a className="case-card" href={study.path} aria-label={`Read the ${study.client} website redesign case study`}>
    <div className="case-card-art">
      <img src={study.art} alt={study.artAlt} width="960" height="960" loading="lazy" decoding="async" />
      <div className="case-card-badges"><span>Website redesign</span><span>{study.category}</span></div>
    </div>
    <svg className="case-card-waves" viewBox="0 0 440 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id={`${study.slug}-wave-green`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#95b475" /><stop offset="100%" stopColor="#61774d" /></linearGradient></defs>
      <path fill="#dce9c9" d="M0 6C95 22 160 0 270 8S390 20 440 6V300H0Z" />
      <path fill="#bfd4a7" d="M0 66C90 35 190 100 300 62S405 48 440 76V300H0Z" />
      <path fill={`url(#${study.slug}-wave-green)`} d="M0 150C105 190 170 115 280 150S385 180 440 145V300H0Z" />
    </svg>
    <div className="case-card-panel">
      <p className="case-card-result">{study.primary}<span>{study.primaryLabel}</span></p>
      <p className="case-card-client">{study.client}</p>
      <h3>{study.title}</h3>
      <dl className="case-card-facts"><div><dt>{study.secondary}</dt><dd>{study.secondaryLabel}</dd></div><div><dt>{study.third}</dt><dd>{study.thirdLabel}</dd></div></dl>
      <span className="case-card-link">Read the case study <span aria-hidden="true">→</span></span>
    </div>
  </a>;
}

