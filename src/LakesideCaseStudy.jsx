import React from 'react';
import { SiteFooter } from './SiteFooter.jsx';
import { ContactSection } from './ContactSection.jsx';
import { CaseStudyCard } from './CaseStudyCard.jsx';
import { ShineRing } from './ShineRing.jsx';

export function LakesideCaseCard() {
  return <CaseStudyCard study={{ slug: 'lakeside', path: '/case-studies/lakeside-laundromat/', client: 'Lakeside Laundromat', title: 'Fresh design. Clear information. More visits.', art: '/assets/case-studies/lakeside-art.webp', artAlt: 'Mosaic artwork of washing machines at Lakeside Laundromat', category: 'Local services', primary: '32%', primaryLabel: 'more foot traffic', secondary: '62%', secondaryLabel: 'more website traffic', third: '27%', thirdLabel: 'more positive reviews' }} />;
}

export function FeaturedLakesideCaseStudy() {
  return <div className="case-feature"><LakesideCaseCard /><div className="case-feature-copy"><h3>A fresh start online.<br />More people through the door.</h3><p>Outdated information and broken links were frustrating customers. We rebuilt Lakeside Laundromat’s site around a simple goal: help people plan a visit with information they can rely on.</p><ul><li>A fully custom, modern redesign</li><li>One page, just as the client wanted</li><li>Animated wave sections and custom forms</li><li>An Instagram feed and ongoing monthly updates</li></ul><a className="hire-team-shine items-center justify-center rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#142012] transition hover:translate-y-[-1px] hover:bg-brandBright" href="/case-studies/lakeside-laundromat/"><ShineRing />Read the Case Study</a></div></div>;
}

export function LakesideCaseStudy() {
  return <div className="case-page">
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="case-site-header"><a className="case-wordmark" href="/" aria-label="Twillful home">twillful.</a><nav aria-label="Main navigation"><a href="/#about">Portfolio</a><a href="/#contact">Hire Our Team <span aria-hidden="true">↗</span></a></nav></header>
    <main id="main" tabIndex={-1}>
      <div className="case-page-main">
      <a className="case-back" href="/#services">← All client stories</a>
      <article className="case-article">
        <header className="case-intro">
          <div className="case-partnership"><span>twillful.</span><img className="bluebird-wordmark" src="/assets/case-studies/lakeside-logo.webp" alt="Lakeside" width="300" height="140" /></div>
          <h1>Fresh design. Clear information. More visits.</h1>
          <p className="case-deck">How we helped Lakeside Laundromat replace an outdated website with a modern, single-page experience that makes planning a visit easier.</p>
          <div className="case-tags"><span>Website redesign</span><span>Custom development</span><span>Ongoing support</span></div>
          <dl className="case-results-strip case-results-strip--bluebird">
            <div><dt>32%</dt><dd>increase in foot traffic</dd></div>
            <div><dt>62%</dt><dd>increase in website traffic</dd></div>
            <div><dt>27%</dt><dd>increase in positive reviews</dd></div>
            <div><dt>2 months</dt><dd>design &amp; development</dd></div>
          </dl>
        </header>
        <figure className="case-showcase">
          <div className="case-desktop-shot"><div className="case-browser-bar"><span aria-hidden="true">● ● ●</span><span>lakesidelaundromat.com</span><span aria-hidden="true">↗</span></div><img src="/assets/case-studies/lakeside-desktop.webp" alt="The current Lakeside Laundromat website on desktop" width="1440" height="1000" loading="lazy" decoding="async" /></div>
          <div className="case-phone-shot"><img src="/assets/case-studies/lakeside-mobile.webp" alt="The current Lakeside Laundromat website on a mobile screen" width="390" height="844" loading="lazy" decoding="async" /></div>
        </figure>
        <div className="case-content-grid">
          <div className="case-story">
            <section id="challenge"><p className="case-section-label">The challenge</p><h2>The website was setting the wrong expectations.</h2><p>Lakeside Laundromat’s website hadn’t been updated since the 2010s. Information was out of date, and broken links made it harder for customers to find what they needed.</p><p>Visitors arrived expecting one thing based on the website and found something different in person. That mismatch was frustrating customers. The goal was a modern website that helped people get to the laundromat and accurately reflected the business they would find there.</p></section>
            <section id="approach"><p className="case-section-label">The approach</p><h2>Everything customers need, on one page.</h2><p>We redesigned the website from scratch over roughly two months. At the client’s request, we kept the experience on a single page, giving Lakeside Laundromat a fully custom site with a fresh look and current information.</p><div className="case-deliverables"><div><h3>A modern, custom design</h3><p>We replaced the dated website with a design built for Lakeside Laundromat and the people planning to visit.</p></div><div><h3>A simpler single-page experience</h3><p>We brought the information together in one place, making it easier to explore the business without navigating between pages.</p></div><div><h3>Details that bring the site to life</h3><p>Animated wave sections gave the new website a distinctive feel. Custom forms provided a way for visitors to get in touch.</p></div><div><h3>Connected to the business</h3><p>We linked a custom Instagram feed and established an ongoing update partnership to help keep the website aligned with the business.</p></div></div></section>
            <section id="results"><p className="case-section-label">The results</p><h2>More visits. Fewer mismatched expectations.</h2><p>Reported project results show a 32% increase in foot traffic, a 62% increase in website traffic, and a 27% increase in positive reviews following the redesign.</p><p>According to the project results provided to Twillful, no negative reviews about website content had been logged since launch at the time of reporting. Keeping online information aligned with the in-person experience remains part of the ongoing work.</p></section>
            <section id="partnership"><p className="case-section-label">The ongoing partnership</p><h2>Keeping the website current.</h2><p>The redesigned site launched in 2026. Lakeside Laundromat continues to work with Twillful through a monthly retainer for ongoing website updates.</p><a className="case-text-link" href="https://lakesidelaundromat.com/" target="_blank" rel="noopener noreferrer">Visit Lakeside Laundromat <span aria-hidden="true">↗</span></a></section>
          </div>
          <aside className="case-sidebar" aria-label="Project details"><div className="case-summary"><p className="case-eyebrow">The project at a glance</p><h2>Lakeside Laundromat</h2><dl><div><dt>Industry</dt><dd>Local services</dd></div><div><dt>Project</dt><dd>Complete website redesign</dd></div><div><dt>Launched</dt><dd>2026</dd></div><div><dt>Timeline</dt><dd>About 2 months</dd></div><div><dt>Partnership</dt><dd>Ongoing monthly support</dd></div></dl><a href="https://lakesidelaundromat.com/" target="_blank" rel="noopener noreferrer">Visit the website ↗</a></div><nav className="case-contents" aria-label="In this case study"><p>In this story</p><a href="#challenge">The challenge</a><a href="#approach">The approach</a><a href="#results">The results</a><a href="#partnership">The partnership</a></nav><div className="case-more-work"><img src="/assets/case-studies/firelands-art.webp" alt="" width="960" height="960" loading="lazy" /><p>A custom home for Firelands United.</p><a className="case-text-link" href="/case-studies/firelands-united/">Read the case study →</a></div></aside>
        </div>
      </article>
      </div>
      <ContactSection />
    </main>
    <SiteFooter homePath="/" />
  </div>;
}
