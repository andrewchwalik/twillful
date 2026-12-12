import React from "react";
import { hydrateRoot } from "react-dom/client";
import TwillfulSite from "./App.jsx";

import { LakesideCaseStudy } from './LakesideCaseStudy.jsx';
import { BluebirdCaseStudy } from './BluebirdCaseStudy.jsx';
import { FirelandsCaseStudy } from './CaseStudy.jsx';
const isCaseStudy = /^\/case-studies\/firelands-united(?:\/|\/index.html)?$/.test(window.location.pathname);
hydrateRoot(document.getElementById("root"), isCaseStudy ? <FirelandsCaseStudy /> : /^\/case-studies\/bluebird(?:\/|\/index.html)?$/.test(window.location.pathname) ? <BluebirdCaseStudy /> : /^\/case-studies\/lakeside-laundromat(?:\/|\/index.html)?$/.test(window.location.pathname) ? <LakesideCaseStudy /> : <TwillfulSite />);
