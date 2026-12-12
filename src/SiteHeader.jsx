import React from 'react';
import { ShineRing } from './ShineRing.jsx';

export function SiteHeader() {
  return <header className="site-nav-header">
    <a className="site-nav-brand" href="/" aria-label="Twillful home"><span>twillful.</span><small>web design agency</small></a>
    <nav aria-label="Main navigation">
      <a href="/">Home</a>
      <a href="/#about">Portfolio</a>
      <a className="hire-team-shine site-nav-hire" href="/#contact"><ShineRing />Hire Our Team</a>
    </nav>
  </header>;
}
