import React from "react";
import { ShineRing } from "./ShineRing.jsx";
import { useReducedMotion } from "./useReducedMotion.js";

export function ContactSection() {
      const prefersReducedMotion = useReducedMotion();
      const [formStatus, setFormStatus] = React.useState({ state: "idle", message: "" });
      const [contactChatStarted, setContactChatStarted] = React.useState(false);
      const CONTACT_RELAY_URL = "https://twillful-contact-relay.chwalik.workers.dev/contact";
      const contactSectionRef = React.useRef(null);
      const contactChatIntentRef = React.useRef(false);

      React.useEffect(() => {
        const node = contactSectionRef.current;
        if (!node || contactChatStarted) return;
        if (prefersReducedMotion) {
          setContactChatStarted(true);
          return;
        }

        let lastScrollY = window.scrollY;

        function markScrollIntent() {
          contactChatIntentRef.current = true;
        }

        function handleKeydown(event) {
          if (["ArrowDown", "PageDown", " ", "Spacebar"].includes(event.key)) {
            contactChatIntentRef.current = true;
          }
        }

        function checkContactVisibility() {
          if (!contactChatIntentRef.current) return;

          const rect = node.getBoundingClientRect();
          const sectionTopReached = rect.top <= window.innerHeight * 0.68;
          const sectionStillVisible = rect.bottom >= window.innerHeight * 0.28;

          if (sectionTopReached && sectionStillVisible) {
            setContactChatStarted(true);
            window.removeEventListener("scroll", handleScroll);
          }
        }

        function handleScroll() {
          const currentScrollY = window.scrollY;

          if (currentScrollY > lastScrollY + 8) {
            contactChatIntentRef.current = true;
          }

          lastScrollY = currentScrollY;
          checkContactVisibility();
        }

        window.addEventListener("wheel", markScrollIntent, { passive: true });
        window.addEventListener("touchmove", markScrollIntent, { passive: true });
        window.addEventListener("keydown", handleKeydown);
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
          window.removeEventListener("wheel", markScrollIntent);
          window.removeEventListener("touchmove", markScrollIntent);
          window.removeEventListener("keydown", handleKeydown);
          window.removeEventListener("scroll", handleScroll);
        };
      }, [contactChatStarted, prefersReducedMotion]);

      async function handleContactSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const company = String(formData.get("company") || "").trim();
        const website = String(formData.get("website") || "").trim();
        const phone = String(formData.get("phone") || "").trim();

        if (!name || !company || !phone) {
          setFormStatus({ state: "error", message: "Please add your name, business name, and phone number." });
          return;
        }

        const limits = { name: 100, company: 160, website: 500, phone: 50 };
        for (const [field, value] of Object.entries({ name, company, website, phone })) {
          if (value.length > limits[field]) {
            setFormStatus({ state: "error", message: `${field} is too long (maximum ${limits[field]} characters).` });
            return;
          }
        }

        setFormStatus({ state: "loading", message: "Sending..." });

        try {
          if (CONTACT_RELAY_URL.includes("REPLACE_WITH_YOUR_WORKER_URL")) {
            throw new Error("Relay URL not configured");
          }

          const response = await fetch(CONTACT_RELAY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              company,
              website,
              phone
            })
          });

          if (!response.ok) {
            throw new Error("Webhook request failed");
          }

          form.reset();
          setFormStatus({ state: "success", message: "Inquiry sent. We will follow up soon." });
        } catch (error) {
          setFormStatus({ state: "error", message: "Submission failed. Please try again." });
        }
      }

  return (
          <section id="contact" ref={contactSectionRef} className="bg-white px-6 py-24 md:px-10 md:py-28 lg:px-16">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-3xl">
                <h2
                  className="font-display text-[2.7rem] font-extrabold leading-[0.96] tracking-[-0.05em] text-[#141414] md:text-[4.1rem]"
                  style={{ fontFamily: '"Canva Sans", "Manrope", sans-serif', fontWeight: 800 }}
                >
                  Ready for a website that makes your business proud?
                </h2>
              </div>

              <div className="mt-14 grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
                <div className="grid gap-6 sm:grid-cols-[auto_1fr] lg:items-start">
                  <div>
                    <div className="max-w-sm text-[1rem] leading-8 text-[#5a6855]">
                      Submit your information in this form. One of our team members will drop you a text to see if we're the right web design agency for you.
                    </div>

                    <div className={`contact-chat ${contactChatStarted ? "is-started" : ""}`} aria-hidden="true">
                      {contactChatStarted && (
                        <>
                          <div className="contact-chat-first">
                            <div className="contact-bubble contact-bubble--typing-first">
                              <span className="contact-bubble-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                              </span>
                            </div>

                            <div className="contact-bubble contact-bubble--incoming">
                              Hey. We have an old website that needs a facelift. Can you guys help us?
                            </div>
                          </div>

                          <div className="contact-chat-response">
                            <div className="contact-bubble contact-bubble--typing">
                              <span className="contact-bubble-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                              </span>
                            </div>

                            <div className="contact-bubble contact-bubble--reply">
                              Thanks for reaching out! We can absolutely help with that. We'll review your current site and put together a little proposal for you.
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <form className="grid gap-x-8 gap-y-7 md:grid-cols-2" onSubmit={handleContactSubmit}>
                    <label className="block">
                      <span className="mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#7b8676]">
                        Name
                      </span>
                      <input
                        name="name"
                        maxLength={100}
                        required
                        className="w-full border-0 border-b border-[#cfd7c9] bg-transparent px-0 py-3 text-[1rem] text-ink outline-none transition focus:border-[#95b475]"
                        placeholder=""
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#7b8676]">
                        Business Name
                      </span>
                      <input
                        name="company"
                        maxLength={160}
                        required
                        className="w-full border-0 border-b border-[#cfd7c9] bg-transparent px-0 py-3 text-[1rem] text-ink outline-none transition focus:border-[#95b475]"
                        placeholder=""
                      />
                    </label>

                    <label className="block md:col-span-2">
                      <span className="mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#7b8676]">
                        Current Website
                      </span>
                      <input
                        name="website"
                        maxLength={500}
                        type="text"
                        className="w-full border-0 border-b border-[#cfd7c9] bg-transparent px-0 py-3 text-[1rem] text-ink outline-none transition focus:border-[#95b475]"
                        placeholder=""
                      />
                    </label>

                    <label className="block md:col-span-2">
                      <span className="mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#7b8676]">
                        Phone Number
                      </span>
                      <input
                        name="phone"
                        maxLength={50}
                        type="tel"
                        required
                        className="w-full border-0 border-b border-[#cfd7c9] bg-transparent px-0 py-3 text-[1rem] text-ink outline-none transition focus:border-[#95b475]"
                        placeholder=""
                      />
                    </label>

                    <div className="md:col-span-2 flex flex-wrap items-center gap-5 pt-2">
                      <button
                        type="submit"
                        disabled={formStatus.state === "loading"}
                        className="hire-team-shine items-center justify-center rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#142012] transition hover:translate-y-[-1px] hover:bg-brandBright"
                      >
                        <ShineRing />
                        {formStatus.state === "loading" ? "Sending..." : "Send Inquiry"}
                      </button>

                      <p
                        role="status"
                        aria-live="polite"
                        aria-atomic="true"
                        className={`text-sm ${
                          formStatus.state === "error" ? "text-[#a34848]" : "text-[#5a6855]"
                        }`}
                      >
                        {formStatus.message}
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
  );
}
