import React from "react";
import { renderToString } from "react-dom/server";
import TwillfulSite from "./App.jsx";

export const html = renderToString(<TwillfulSite />);

import { FirelandsCaseStudy } from './CaseStudy.jsx';
export const caseStudyHtml = renderToString(<FirelandsCaseStudy />);

import { BluebirdCaseStudy } from './BluebirdCaseStudy.jsx';
export const bluebirdCaseHtml = renderToString(<BluebirdCaseStudy />);

import { LakesideCaseStudy } from './LakesideCaseStudy.jsx';
export const lakesideCaseHtml = renderToString(<LakesideCaseStudy />);
