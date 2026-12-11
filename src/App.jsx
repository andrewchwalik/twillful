import React from "react";
import { ContactSection } from "./ContactSection.jsx";
import { useReducedMotion } from "./useReducedMotion.js";
import { SiteFooter } from "./SiteFooter.jsx";
import { CardImage } from "./CardImage.jsx";
import { GalleryRow } from "./GalleryRow.jsx";
import { entranceFrames, finalCardTransform } from "./motion.js";
import { useHeroSpotlight } from "./useHeroSpotlight.js";
import { siteProjects, includeAllProjects } from "./projects.js";
import { heroCards, mobileHeroKeys } from "./heroCards.js";
import { ShineRing } from "./ShineRing.jsx";
import { FeaturedCaseStudy } from "./CaseStudy.jsx";
import { HeroCallout } from "./HeroCallout.jsx";

const { adamh: adamhProject, personal: personalProject } = siteProjects;

    const services = [
      {
        number: "01",
        title: "Content Creation",
        text: "Social concepts, campaign assets, and brand storytelling designed to feel current and impossible to scroll past."
      },
      {
        number: "02",
        title: "Website Design",
        text: "Stronger digital homes for brands that need to look more intentional, premium, and conversion-ready."
      },
      {
        number: "03",
        title: "Creative Direction",
        text: "Visual systems and rollout direction that keep content, messaging, and web design speaking the same language."
      }
    ];

    const process = [
      {
        title: "Find the angle",
        text: "We sharpen the positioning first so the visuals and copy have a clear job to do."
      },
      {
        title: "Build the system",
        text: "We design the hero moments, content structure, and web experience around a cohesive visual direction."
      },
      {
        title: "Launch polished",
        text: "You leave with stronger creative, a cleaner web presence, and assets that can keep scaling with you."
      }
    ];

    const galleryCardsTop = includeAllProjects([
      { ...siteProjects.bluebird, offset: 8, delay: "0s" },
      { ...siteProjects.lakeside, offset: 15, delay: "0.4s" },
      { ...personalProject, offset: 5, delay: "0.8s" },
      { ...siteProjects.captionLab, offset: 14, delay: "1.2s" },
      { ...adamhProject, offset: 7, delay: "1.6s" },
      { label: "UX", background: "linear-gradient(160deg, #c8ced8 0%, #e4d7d1 46%, #f7f4ef 100%)", offset: 13, delay: "2s" },
      { label: "Identity", background: "linear-gradient(160deg, #e28b8b 0%, #d43e3e 42%, #76b6e5 100%)", offset: 4, delay: "2.4s" },
      { ...siteProjects.firelands, offset: 11, delay: "2.8s" },
      { label: "Website", background: "linear-gradient(160deg, #fad046 0%, #f9f68a 38%, #ffb03b 100%)", offset: 6, delay: "3.2s" },
      { label: "Studio", background: "linear-gradient(160deg, #d96932 0%, #f48c5a 42%, #6a271c 100%)", offset: 12, delay: "3.6s" }
    ]);

    const galleryCardsBottom = includeAllProjects([
      { label: "Content", background: "linear-gradient(160deg, #58a8aa 0%, #9fe3d9 44%, #f5f0d4 100%)", offset: 11, delay: "0.2s" },
      { label: "Campaign", background: "linear-gradient(160deg, #f47e53 0%, #ffb06e 44%, #fff0d7 100%)", offset: 5, delay: "0.6s" },
      { ...siteProjects.bluebird, offset: 12, delay: "1s" },
      { label: "Social", background: "linear-gradient(160deg, #6aafe5 0%, #a6d6f6 42%, #f4d576 100%)", offset: 7, delay: "1.4s" },
      { ...siteProjects.lakeside, offset: 14, delay: "1.8s" },
      { ...siteProjects.captionLab, offset: 6, delay: "2.2s" },
      { ...personalProject, offset: 10, delay: "2.6s" },
      { ...adamhProject, offset: 4, delay: "3s" },
      { ...siteProjects.firelands, offset: 13, delay: "3.4s" },
      { label: "Studio", background: "linear-gradient(160deg, #5d2fa0 0%, #8a55d6 42%, #f2b3ff 100%)", offset: 8, delay: "3.8s" }
    ]);

    const heroSpotlightKeys = [...heroCards].sort((a, b) => a.motion.end.x - b.motion.end.x).map(card => card.key);

    function AnimatedHeroHeader() {
      const heroCardRefs = React.useRef({});
      const heroRef = React.useRef(null);
      const fanRef = React.useRef(null);
      const prefersReducedMotion = useReducedMotion();
      const [mobileHeader, setMobileHeader] = React.useState(false);
      React.useEffect(() => {
        const query = window.matchMedia('(max-width: 639px)');
        const update = () => setMobileHeader(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
      }, []);
      const [settled, setSettled] = React.useState(false);
      const spotlight = useHeroSpotlight({ keys: mobileHeader ? mobileHeroKeys : heroSpotlightKeys, settled, reducedMotion: prefersReducedMotion, heroRef });

      React.useEffect(() => {
        const fan = fanRef.current;
        const scene = fan.querySelector(".hero-fan-scene");
        const fitFan = () => {
          if (!fan.clientWidth || !scene.offsetWidth) return;
          const scale = Math.min(1, fan.clientWidth / scene.offsetWidth);
          fan.style.setProperty("--fan-scale", scale);
          fan.style.height = `${scene.offsetHeight * scale}px`;
        };
        fitFan();
        const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitFan) : null;
        observer?.observe(fan);
        window.addEventListener("resize", fitFan);
        return () => {
          observer?.disconnect();
          window.removeEventListener("resize", fitFan);
        };
      }, []);

      React.useEffect(() => {
        let active = true;
        let remaining = heroCards.length;
        setSettled(false);
        const animations = [];
        const elements = Object.values(heroCardRefs.current).filter(Boolean);
        const finish = () => heroCards.forEach(card => {
          const element = heroCardRefs.current[card.key];
          element.style.opacity = "1";
          element.style.transform = finalCardTransform(card.motion.end, true);
          element.style.willChange = "auto";
        });
        if (prefersReducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          finish();
          heroRef.current.classList.add("is-ready");
          setSettled(true);
          return;
        }
        // Decode only the priority hero images, not the offscreen gallery/logos.
        const decoded = elements.map(element => {
          const image = element.querySelector("img");
          return image?.decode ? image.decode().catch(() => {}) : Promise.resolve();
        });
        Promise.all(decoded).then(() => {
          if (!active) return;
          const fanScale = parseFloat(getComputedStyle(fanRef.current).getPropertyValue("--fan-scale")) || 1;
          // Coordinates belong to the unscaled scene, including the below-screen start.
          const belowFold = Math.max(420, (window.innerHeight - elements[0].getBoundingClientRect().top + 140) / fanScale);
          const startTime = document.timeline?.currentTime;
          heroRef.current.classList.add("is-ready");
          heroCards.forEach(card => {
            const element = heroCardRefs.current[card.key];
            element.style.willChange = "transform, opacity";
            const animation = element.animate(entranceFrames(card.motion.end, belowFold, 180, true), {
              duration: 2200, easing: "linear", fill: "both"
            });
            if (startTime != null) animation.startTime = startTime;
            animations.push(animation);
            animation.onfinish = () => {
              element.style.opacity = "1";
              element.style.transform = finalCardTransform(card.motion.end, true);
              element.style.willChange = "auto";
              animation.cancel();
              remaining -= 1;
              if (active && remaining === 0) setSettled(true);
            };
          });
        });
        return () => {
          active = false;
          animations.forEach(animation => animation.cancel());
        };
      }, [prefersReducedMotion]);

      return (
        <section ref={heroRef} className="saas-hero-shell" data-cards-settled={settled}>
          <div className="saas-stage">
            <div className="flex h-full min-h-[720px] flex-col px-7 pt-7 sm:px-10 sm:pt-9 lg:px-12">
              <div className="flex items-center justify-between gap-6">
                <div>
                  <div
                    className="font-display text-3xl font-extrabold tracking-[-0.06em] text-brand sm:text-4xl"
                    style={{ fontFamily: '"Canva Sans", "Manrope", sans-serif', fontWeight: 800 }}
                  >
                    twillful.
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#61774d]">
                    web design agency
                  </div>
                </div>

                <nav className="hidden items-center gap-8 text-sm font-semibold text-[#223124] lg:flex">
                  <a href="#about" className="transition hover:text-brandDeep">Portfolio</a>
                  <a href="#contact" className="transition hover:text-brandDeep">Hire Us</a>
                </nav>
              </div>

              <div className="relative flex flex-1 flex-col items-center justify-center pb-16 pt-10 text-center sm:pt-14">
                <div className="hero-copy max-w-5xl">
                  <div className="mb-5 text-[11px] font-bold uppercase tracking-[0.42em] text-brand sm:text-xs">
                    Web Design For Brands That Want More Attention
                  </div>
                  <h1
                    className="mx-auto max-w-4xl font-display text-[3rem] font-extrabold leading-[0.96] tracking-[-0.07em] text-[#141414] sm:text-[3.8rem] md:text-[4.55rem] lg:text-[4.9rem]"
                    style={{ fontFamily: '"Canva Sans", "Manrope", sans-serif', fontWeight: 800 }}
                  >
                    Let's make your website
                    <br />
                    a work of art.
                  </h1>
                </div>

                <div ref={fanRef} className="hero-fan relative w-full">
                  <div className="hero-fan-scene">
                  {heroCards.map((card) => {
                    const CardTag = card.url ? "a" : "div";

                    return (
                      <CardTag
                        key={card.key}
                        ref={(element) => {
                          heroCardRefs.current[card.key] = element;
                        }}
                        {...(card.url
                          ? { href: card.url, target: "_blank", rel: "noreferrer noopener", "aria-label": `Visit ${card.company}` }
                          : {})}
                        className={card.className}
                        style={card.style}
                        data-card-key={card.key}
                        data-mobile-visible={card.mobileVisible}
                        data-highlighted={spotlight.activeKey === card.key}
                        onPointerEnter={event => spotlight.pointerEnter(card.key, event)}
                        onPointerLeave={() => spotlight.pointerLeave(card.key)}
                        onFocus={event => spotlight.focus(card.key, event)}
                        onBlur={() => spotlight.blur(card.key)}
                      >
                        <div className="hero-card-art">
                          {card.image && <CardImage src={card.image} hero fetchpriority={card.key === "lead" ? "high" : "auto"} alt={card.company || card.label || card.title} className="hero-card-image" />}
                          {!card.image && (
                            <>
                              <div className="hero-card-grid" />
                              <div className="hero-card-line" />
                              <div className="absolute inset-x-5 bottom-5 rounded-[20px] bg-white/18 p-4 backdrop-blur-[2px]">
                                <div className="text-left text-[12px] font-black uppercase tracking-[0.2em] text-white/86">
                                  {card.title}
                                </div>
                                <div className="mt-1 text-left text-2xl font-extrabold text-white">
                                  {card.accent}
                                </div>
                              </div>
                              <div className="hero-card-circle" style={card.circle} />
                            </>
                          )}
                        </div>
                      </CardTag>
                    );
                  })}
                  </div>
                </div>

                <p className="hero-subcopy mx-auto max-w-2xl text-[0.95rem] leading-7 text-[#4f5c4e] sm:text-base">
                  Twillful designs modern websites for brands that need sharper visuals, clearer messaging, and a front end that feels as polished as the work behind it.
                </p>

                <div className="hero-actions mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-8">
                  <a
                    href="#contact"
                    className="hire-team-shine rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#142012] transition hover:translate-y-[-1px] hover:bg-brandBright"
                  >
                    <ShineRing />
                    Hire Our Team
                  </a>
                </div>

              </div>
            </div>
          </div>
          <HeroCallout card={heroCards.find(card => card.key === spotlight.activeKey)} cardRefs={heroCardRefs} containerRef={heroRef} />
        </section>
      );
    }

    function TwillfulSite() {
      const trustRef = React.useRef(null);

      React.useEffect(() => {
        const node = trustRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              node.classList.add("is-visible");
              observer.disconnect();
            }
          },
          { threshold: 0.22 }
        );

        observer.observe(node);
        return () => observer.disconnect();
      }, []);

      return (
        <div>
          <a href="#main" className="skip-link">Skip to content</a>
          <main id="main" tabIndex={-1}>
          <AnimatedHeroHeader />

          <section id="services" className="trust-section px-6 pb-24 pt-24 md:px-10 md:pb-28 md:pt-28 lg:px-16">
            <div ref={trustRef} className="trust-reveal mx-auto max-w-7xl">
              <div className="max-w-4xl">
                <h2
                  className="font-display text-[2.15rem] font-extrabold leading-[1] tracking-[-0.05em] text-[#141414] md:text-[3.4rem]"
                  style={{ fontFamily: '"Canva Sans", "Manrope", sans-serif', fontWeight: 800 }}
                >
                  Trusted by companies large &amp; small.
                </h2>
                <p className="mt-5 max-w-4xl text-base leading-7 text-[#5a6855] md:text-[1.1rem]">
                  Our site designers are experts at turning a vision into a website that looks like a work of art and converts.
                </p>
              </div>

              <FeaturedCaseStudy />
            </div>
          </section>

          <section id="about" className="gallery-section py-20 md:py-24">
            <div>
              <div className="px-0 py-6 sm:py-8 md:py-10">
                <GalleryRow cards={galleryCardsTop} />

                <div className="mx-auto max-w-2xl px-4 py-14 text-center md:py-16">
                  <h2
                    className="font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-[#141414] md:text-[4.25rem]"
                    style={{ fontFamily: '"Canva Sans", "Manrope", sans-serif', fontWeight: 800 }}
                  >
                    Our portfolio is an art gallery.
                  </h2>
                  <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5a6855] md:text-lg">
                    Select a linked project in our gallery of art to see our work in action.
                  </p>
                </div>

                <GalleryRow cards={galleryCardsBottom} reverse hiddenLabels={galleryCardsTop.map(card => card.label)} />
              </div>
            </div>
          </section>

          <ContactSection />

          </main>
          <SiteFooter />
        </div>
      );
    }


export default TwillfulSite;
