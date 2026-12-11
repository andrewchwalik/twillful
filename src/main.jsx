import React from "react";
import { hydrateRoot } from "react-dom/client";
import TwillfulSite from "./App.jsx";

import { FirelandsCaseStudy } from './CaseStudy.jsx';
const isCaseStudy = /^\/case-studies\/firelands-united(?:\/|\/index.html)?$/.test(window.location.pathname);
hydrateRoot(document.getElementById("root"), isCaseStudy ? <FirelandsCaseStudy /> : <TwillfulSite />);
