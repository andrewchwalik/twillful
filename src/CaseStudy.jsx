import React from 'react';
import { firelandsCase as study } from './firelandsCase.js';
import { CardImage } from './CardImage.jsx';
import { ShineRing } from './ShineRing.jsx';

export function FirelandsCaseCard() {
  return <a className="case-card" href={study.path} aria-label="Read the Firelands United website redesign case study">
    <div className="case-card-art">
      <img src="/assets/case-studies/firelands-art.webp" alt="Woven textile artwork of Firelands United players and supporters at a soccer match" width="960" height="960" loading="lazy" decoding="async" />
      <div className="case-card-badges"><span>Website redesign</span><span>Sports &amp; community</span></div>
    </div>
    <div className="case-card-panel">
      <p className="case-card-result">{study.sessions}<span>more sessions</span></p>
      <p className="case-card-client">{study.client}</p>
      <h3>{study.title}</h3>
      <dl className="case-card-facts"><div><dt>{study.engagement}</dt><dd>more time on site per user</dd></div><div><dt>{study.launch}</dt><dd>site launch</dd></div></dl>
      <p className="case-card-note">{study.note}</p>
      <span className="case-card-link">Read the case study <span aria-hidden="true">↗</span></span>
    </div>
  </a>;
}

export function FeaturedCaseStudy() {
  return <div className="case-feature">
    <FirelandsCaseCard />
    <div className="case-feature-copy">
      <p className="case-eyebrow">Featured client story / 01</p>
      <h3>Built for the club.<br />Made for its community.</h3>
      <p>A basic template couldn’t capture Firelands United. We built a custom website around its players, its personality, and the people who support it.</p>
      <ul><li>A complete redesign, built from scratch</li><li>Custom forms and clearer navigation</li><li>Distinct mobile and desktop experiences</li><li>Ongoing updates through a monthly partnership</li></ul>
      <a className="case-text-link" href={study.path}>See what changed <span aria-hidden="true">↗</span></a>
    </div>
  </div>;
}

export function FirelandsCaseStudy() {
  return <div className="case-page">
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="case-site-header"><a className="case-wordmark" href="/" aria-label="Twillful home">twillful.</a><nav aria-label="Main navigation"><a href="/#about">Portfolio</a><a href="/#contact">Hire Our Team <span aria-hidden="true">↗</span></a></nav></header>
    <main id="main" tabIndex={-1} className="case-page-main">
      <a className="case-back" href="/#services">← All client stories</a>
      <article className="case-article">
        <header className="case-intro">
          <div className="case-partnership"><span>twillful.</span><span aria-hidden="true">×</span><CardImage src="assets/client-logos/firelands-united-logo.png" alt="" /><span>Firelands United</span></div>
          <p className="case-eyebrow">A custom website / A stronger club identity</p>
          <h1>{study.title}</h1>
          <p className="case-deck">How we moved Firelands United beyond a basic template and built a more expressive home for its players, supporters, and community.</p>
          <div className="case-tags"><span>Website redesign</span><span>Custom development</span><span>Ongoing support</span></div>
          <dl className="case-results-strip">
            <div><dt>{study.sessions}</dt><dd>increase in sessions</dd></div>
            <div><dt>{study.engagement}</dt><dd>increase in time on site per user</dd></div>
            <div><dt>{study.launch}</dt><dd>website launch</dd></div>
            <div><dt>≈6 months</dt><dd>design &amp; development</dd></div>
          </dl>
          <p className="case-results-note">{study.note} Engagement metric definition also pending. <a href="#results">About these results ↓</a></p>
        </header>
        <figure className="case-showcase">
          <div className="case-desktop-shot"><div className="case-browser-bar"><span aria-hidden="true">● ● ●</span><span>firelandsunited.com</span><span aria-hidden="true">↗</span></div><img src="/assets/case-studies/firelands-desktop.webp" alt="The current Firelands United website on desktop" width="1440" height="1000" loading="lazy" decoding="async" /></div>
          <div className="case-phone-shot"><img src="/assets/case-studies/firelands-mobile.webp" alt="The current Firelands United website on a mobile screen" width="390" height="844" loading="lazy" decoding="async" /></div>
          <figcaption>The current website, on desktop and mobile. Captured December 2026; the site continues to evolve through our ongoing partnership.</figcaption>
        </figure>
        <div className="case-content-grid">
          <div className="case-story">
            <section id="challenge"><p className="case-section-number">01 / The challenge</p><h2>The club had outgrown its template.</h2><p>Firelands United’s original website was built in-house using a standard website builder. It covered the basics, but the template limited how the club could present itself and what it could customize.</p><p>The team wanted something more fun, more distinctive, and more representative of the club. The website needed to put players in the spotlight, introduce the club to the public, and give potential sponsors, future players, and community members a reason to explore.</p></section>
            <section id="approach"><p className="case-section-number">02 / The approach</p><h2>Start with the club. Build from there.</h2><p>We redesigned the website from scratch. Instead of fitting the club into another template, we created a custom design and front end around its identity, content, and visitors.</p><p>Over roughly six months, we worked through the design and development of a site with more personality and a simpler flow. The goal was a better-branded website that represented Firelands United properly and brought more people into its world.</p>
              <div className="case-deliverables"><div><h3>A recognizable club identity</h3><p>Custom page headers and visual details gave the club room to show its personality and highlight its players.</p></div><div><h3>Clearer paths through the site</h3><p>We simplified the flow so visitors could find the club information they came for more easily.</p></div><div><h3>Details made for this team</h3><p>Custom forms and a specially designed, animated merchandise button made the experience feel specific to Firelands.</p></div><div><h3>Mobile with its own attention</h3><p>We added distinct design elements for mobile and desktop, rather than treating the phone experience as an afterthought.</p></div></div>
            </section>
            <section id="results"><p className="case-section-number">03 / The results</p><h2>More visits. More time with the club.</h2><p>Reported project results show a sessions increase of more than 780% and an increase of more than 560% in time spent on site per user following the redesign. The club also received unsolicited compliments about the website.</p><div className="case-evidence-note"><h3>About the reported figures</h3><p>{study.detailNote}</p></div><p>The finished site gave the club a custom platform for presenting its players and sharing its identity.</p></section>
            <section id="partnership"><p className="case-section-number">04 / The ongoing partnership</p><h2>A launch, not a handoff.</h2><p>The redesigned site launched in 2025. Firelands United remains an ongoing Twillful client, with a monthly retainer for continued website updates. The site can keep changing as the club does.</p><a className="case-text-link" href="https://firelandsunited.com/" target="_blank" rel="noopener noreferrer">Visit Firelands United <span aria-hidden="true">↗</span></a></section>
          </div>
          <aside className="case-sidebar" aria-label="Project details"><div className="case-summary"><p className="case-eyebrow">The project at a glance</p><h2>Firelands United</h2><dl><div><dt>Industry</dt><dd>Soccer / Community</dd></div><div><dt>Project</dt><dd>Complete website redesign</dd></div><div><dt>Launched</dt><dd>{study.launch}</dd></div><div><dt>Timeline</dt><dd>{study.duration}</dd></div><div><dt>Partnership</dt><dd>Ongoing monthly support</dd></div></dl><a href="https://firelandsunited.com/" target="_blank" rel="noopener noreferrer">Visit the website ↗</a></div><nav className="case-contents" aria-label="In this case study"><p>In this story</p><a href="#challenge">01 — The challenge</a><a href="#approach">02 — The approach</a><a href="#results">03 — The results</a><a href="#partnership">04 — The partnership</a></nav><div className="case-more-work"><img src="/assets/case-studies/firelands-art.webp" alt="" width="960" height="960" loading="lazy" /><p>Every brand has a different story.</p><a className="case-text-link" href="/#about">Explore our portfolio ↗</a></div></aside>
        </div>
      </article>
      <section className="case-bottom-cta"><p className="case-eyebrow">Your business. Your next chapter.</p><h2>Let’s make a website<br />that feels like you.</h2><p>Custom design, a clearer experience, and a team that keeps working with you.</p><a className="hire-team-shine case-hire" href="/#contact"><ShineRing />Hire Our Team <span aria-hidden="true">↗</span></a></section>
    </main>
    <footer className="case-footer"><a className="case-wordmark" href="/">twillful.</a><p>Web design for brands that want more attention.</p><a href="/#contact">Start a conversation ↗</a></footer>
  </div>;
}
