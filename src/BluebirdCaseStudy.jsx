import React from 'react';
import { SiteFooter } from './SiteFooter.jsx';
import { ContactSection } from './ContactSection.jsx';
import { CaseStudyCard } from './CaseStudyCard.jsx';
import { ShineRing } from './ShineRing.jsx';

export function BluebirdCaseCard() {
  return <CaseStudyCard study={{ slug: 'bluebird', path: '/case-studies/bluebird/', client: 'Bluebird', title: 'Good food. A better way to order.', art: '/assets/case-studies/bluebird-art.webp', artAlt: 'Painterly artwork of a toasted Bluebird sandwich', category: 'Food & hospitality', primary: '220%', primaryLabel: 'more online ordering', secondary: '135%', secondaryLabel: 'more sessions', third: '6% → 34%', thirdLabel: 'visitor-to-order conversion' }} />;
}

export function FeaturedBluebirdCaseStudy() {
  return <div className="case-feature"><BluebirdCaseCard /><div className="case-feature-copy"><h3>Made to make you hungry.<br />Built to make ordering easy.</h3><p>A confusing menu experience was getting in the way. We gave Bluebird a custom website that puts the food first and brings online ordering within one tap.</p><ul><li>A fully custom redesign with clearer navigation</li><li>Fresh food photography from a custom shoot</li><li>Prominent, one-tap access to online ordering</li><li>Animated popups, a news ticker, and an Instagram feed</li></ul><a className="hire-team-shine items-center justify-center rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#142012] transition hover:translate-y-[-1px] hover:bg-brandBright" href="/case-studies/bluebird/"><ShineRing />Read the Case Study</a></div></div>;
}

export function BluebirdCaseStudy() {
  return <div className="case-page">
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="case-site-header"><a className="case-wordmark" href="/" aria-label="Twillful home">twillful.</a><nav aria-label="Main navigation"><a href="/#about">Portfolio</a><a href="/#contact">Hire Our Team <span aria-hidden="true">↗</span></a></nav></header>
    <main id="main" tabIndex={-1}>
      <div className="case-page-main">
      <a className="case-back" href="/#services">← All client stories</a>
      <article className="case-article">
        <header className="case-intro">
          <div className="case-partnership"><span>twillful.</span><img className="bluebird-wordmark" src="/assets/case-studies/bluebird-logo.webp" alt="Bluebird" width="300" height="140" /></div>
          <h1>Good food. A better way to order.</h1>
          <p className="case-deck">How we helped Bluebird move beyond a generic template with appetizing photography, clearer navigation, and online ordering one tap away.</p>
          <div className="case-tags"><span>Website redesign</span><span>Custom development</span><span>Ongoing support</span></div>
          <dl className="case-results-strip case-results-strip--bluebird">
            <div><dt>220%</dt><dd>increase in online ordering</dd></div>
            <div><dt>135%</dt><dd>increase in sessions</dd></div>
            <div><dt>6% → 34%</dt><dd>visitor-to-order conversion rate</dd></div>
            <div><dt>4 months</dt><dd>design &amp; development</dd></div>
          </dl>
        </header>
        <figure className="case-showcase">
          <div className="case-desktop-shot"><div className="case-browser-bar"><span aria-hidden="true">● ● ●</span><span>bluebird.ooo</span><span aria-hidden="true">↗</span></div><img src="/assets/case-studies/bluebird-desktop.webp" alt="The current Bluebird website on desktop" width="1440" height="1000" loading="lazy" decoding="async" /></div>
          <div className="case-phone-shot"><img src="/assets/case-studies/bluebird-mobile.webp" alt="The current Bluebird website on a mobile screen" width="390" height="844" loading="lazy" decoding="async" /></div>
        </figure>
        <div className="case-content-grid">
          <div className="case-story">
            <section id="challenge"><p className="case-section-label">The challenge</p><h2>Finding the menu shouldn’t be the hard part.</h2><p>Bluebird’s old website used a generic template. The team believed that was the kind of site they needed to accept online orders through their point-of-sale system, but online ordering was slow to gain traction.</p><p>Customers struggled to find the menu. Multiple versions were available, and some were incorrect or out of date. Bluebird needed a clearer route from browsing the food to placing an order, along with a website that made people hungry.</p></section>
            <section id="approach"><p className="case-section-label">The approach</p><h2>Make the food shine. Make ordering easy.</h2><p>We rebuilt the website from scratch over roughly four months, giving Bluebird a fully custom design and a simpler flow. The focus was on helping visitors find what they wanted and making online ordering prominent and accessible in one click or tap.</p><div className="case-deliverables"><div><h3>Food worth a closer look</h3><p>We photographed Bluebird’s food in a custom photo session, creating fresh imagery that puts the menu at the center of the experience.</p></div><div><h3>A clearer path to an order</h3><p>We simplified navigation and made online ordering easy to spot and reach from the website.</p></div><div><h3>Personality throughout the site</h3><p>Custom animated popups and a news ticker gave Bluebird more ways to draw attention to what’s happening.</p></div><div><h3>A connection to the latest updates</h3><p>We linked a custom Instagram feed, bringing Bluebird’s social content into the website experience.</p></div></div></section>
            <section id="results"><p className="case-section-label">The results</p><h2>More visitors became customers.</h2><p>Reported project results show a 220% increase in online ordering and a 135% increase in sessions following the redesign. The visitor-to-order conversion rate rose from 6% to 34%, an increase of 28 percentage points.</p><p>The new experience brought Bluebird’s food forward and made it simpler for visitors to take the next step: placing an order.</p></section>
            <section id="partnership"><p className="case-section-label">The ongoing partnership</p><h2>Built to keep up with Bluebird.</h2><p>The redesigned site launched in 2025. Bluebird continues to work with Twillful through a monthly retainer for ongoing website updates.</p><a className="case-text-link" href="https://bluebird.ooo/" target="_blank" rel="noopener noreferrer">Visit Bluebird <span aria-hidden="true">↗</span></a></section>
          </div>
          <aside className="case-sidebar" aria-label="Project details"><div className="case-summary"><p className="case-eyebrow">The project at a glance</p><h2>Bluebird</h2><dl><div><dt>Industry</dt><dd>Food & hospitality</dd></div><div><dt>Project</dt><dd>Complete website redesign</dd></div><div><dt>Launched</dt><dd>2025</dd></div><div><dt>Timeline</dt><dd>About 4 months</dd></div><div><dt>Partnership</dt><dd>Ongoing monthly support</dd></div></dl><a href="https://bluebird.ooo/" target="_blank" rel="noopener noreferrer">Visit the website ↗</a></div><nav className="case-contents" aria-label="In this case study"><p>In this story</p><a href="#challenge">The challenge</a><a href="#approach">The approach</a><a href="#results">The results</a><a href="#partnership">The partnership</a></nav><div className="case-more-work"><img src="/assets/case-studies/firelands-art.webp" alt="" width="960" height="960" loading="lazy" /><p>A custom home for Firelands United.</p><a className="case-text-link" href="/case-studies/firelands-united/">Read the case study →</a></div></aside>
        </div>
      </article>
      </div>
      <ContactSection />
    </main>
    <SiteFooter homePath="/" />
  </div>;
}
