import React from "react";

export function SiteFooter({ homePath = "" }) {
  return (
          <footer className="bg-white px-6 pb-10 text-sm text-brand md:px-10 lg:px-16">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 pt-8 md:flex-row md:items-center md:justify-between">
              <div>© <span id="year">{new Date().getFullYear()}</span> twillful.</div>
              <div className="flex items-center gap-5">
                <a href={`${homePath}#about`} className="transition hover:text-brandDeep">Portfolio</a>
                <a href={`${homePath}#contact`} className="transition hover:text-brandDeep">Hire Us</a>
              </div>
            </div>
          </footer>
  );
}
