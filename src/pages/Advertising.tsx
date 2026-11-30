import { useState, type FormEvent } from "react";
import { Eye, Megaphone, Handshake, CheckCircle2, Send, RotateCcw } from "lucide-react";
import Reveal from "../components/Reveal";
import { PageHero, SectionHeading } from "../components/ui";
import { IMAGES, type PageId } from "../data/content";

const OPPORTUNITIES = [
  {
    icon: Eye,
    title: "Brand Visibility",
    description:
      "Explore opportunities to introduce your brand to audiences interested in the events industry.",
  },
  {
    icon: Megaphone,
    title: "Industry Promotion",
    description:
      "Highlight your business, services or offerings within the special events industry.",
  },
  {
    icon: Handshake,
    title: "Advertising Partnerships",
    description:
      "Connect with Special Events Channel to discuss potential promotional opportunities.",
  },
];

const inputClass =
  "w-full rounded-xl border border-[#d9ece1] bg-white px-4 py-3.5 text-[15px] text-[#16211c] placeholder:text-[#8aa396] outline-none transition-all duration-200 focus:border-[#8cbc84] focus:ring-4 focus:ring-[#8cbc84]/15";

export default function Advertising({ onNavigate: _onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", subject: "", message: "" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Frontend-only demonstration — no data is sent, stored or transmitted.
    setSubmitted(true);
  };

  const reset = () => {
    setForm({ name: "", company: "", email: "", subject: "", message: "" });
    setSubmitted(false);
  };

  return (
    <>
      <PageHero
        eyebrow="Advertising"
        title="Advertise With"
        accent="Special Events Channel."
        description="Connect your brand with audiences interested in the special events industry, conventions, hospitality, venues and professional experiences."
        image={IMAGES.advertisingHero}
        imageAlt={IMAGES.advertisingHeroAlt}
      />

      {/* ── Connect with the Industry ──────────────────────── */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="connect-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                label="Connect With the Industry"
                title="A Platform Centered on"
                accent="Special Events."
              />
              <Reveal delay={100}>
                <p className="mt-6 text-[16px] leading-relaxed text-[#4a5a53] sm:text-[17px]">
                  Special Events Channel offers a platform centered around the world of special
                  events, meetings, conferences, hospitality and professional experiences.
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-[#4a5a53] sm:text-[17px]">
                  Whether your brand serves hotels, resorts, venues, conventions or the professionals
                  behind them, our coverage brings your message into the heart of the industry
                  conversation.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Hospitality", "Conventions", "Venues", "Professional Experiences"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#eef7f2] px-4 py-2 text-[13px] font-bold text-[#0b3b2c]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal className="relative">
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-[2.5rem] brand-gradient-soft"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(11,59,44,0.16)]">
                <img
                  src={IMAGES.advertisingSplit}
                  alt={IMAGES.advertisingSplitAlt}
                  loading="lazy"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[480px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04150f]/30 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Opportunities ──────────────────────────────────── */}
      <section className="bg-[#f7fbf9] py-16 sm:py-20 lg:py-24" aria-labelledby="opportunities-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Advertising Opportunities"
            title="Ways to Reach the"
            accent="Industry."
            description="Potential opportunities to place your brand within the world of special events — presented as possibilities to explore together."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
            {OPPORTUNITIES.map((opp, i) => (
              <Reveal key={opp.title} delay={i * 100}>
                <article className="group h-full rounded-3xl border border-[#e6f0ea] bg-white p-8 shadow-[0_10px_36px_rgba(11,59,44,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(11,59,44,0.12)]">
                  <div className="h-1.5 w-14 rounded-full brand-gradient-x" aria-hidden="true" />
                  <span className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef7f2] text-[#8cbc84] transition-colors duration-300 group-hover:bg-[#8cbc84] group-hover:text-white">
                    <opp.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#0b3b2c]">{opp.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4a5a53]">{opp.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-10 max-w-2xl text-center">
            <p className="text-[13px] leading-relaxed text-[#7d9187]">
              Advertising opportunities are indicative and subject to discussion. No audience figures,
              rates or guaranteed reach are implied.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Inquiry form (frontend only) ───────────────────── */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="inquiry-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                label="Advertising Inquiry"
                title="Start the"
                accent="Conversation."
              />
              <Reveal delay={100}>
                <p className="mt-6 text-[16px] leading-relaxed text-[#4a5a53] sm:text-[17px]">
                  Tell us about your brand and the audiences you hope to reach. Complete the form and
                  our team will review your inquiry.
                </p>
                <ul className="mt-7 space-y-3.5">
                  {[
                    "Introduce your brand to the events industry",
                    "Promote services within special events",
                    "Discuss potential partnership opportunities",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[15px] font-semibold text-[#0b3b2c]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e2f1e9] text-[#8cbc84]">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="rounded-[2rem] border border-[#e6f0ea] bg-white p-7 shadow-[0_24px_60px_rgba(11,59,44,0.10)] sm:p-9">
                {submitted ? (
                  <div className="animate-fade-in py-10 text-center" role="status" aria-live="polite">
                    <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#e2f1e9] text-[#8cbc84]">
                      <CheckCircle2 className="h-8 w-8" />
                    </span>
                    <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-[#0b3b2c]">
                      Thank you for your interest.
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[#4a5a53]">
                      Your inquiry has been prepared. This is a demonstration form — no information
                      was sent or stored.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-[#0b3b2c]/15 px-6 py-3 text-[14px] font-bold text-[#0b3b2c] transition-all hover:border-[#8cbc84] hover:text-[#8cbc84] outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate={false}>
                    <h3 id="inquiry-heading" className="text-xl font-extrabold tracking-tight text-[#0b3b2c]">
                      Advertising Inquiry Form
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-[#7d9187]">
                      Frontend demonstration only — nothing is submitted or stored.
                    </p>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="f-name" className="mb-2 block text-[13px] font-bold text-[#0b3b2c]">
                          Full Name <span className="text-[#8cbc84]" aria-hidden="true">*</span>
                        </label>
                        <input id="f-name" name="name" type="text" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={set("name")} className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="f-company" className="mb-2 block text-[13px] font-bold text-[#0b3b2c]">
                          Company
                        </label>
                        <input id="f-company" name="company" type="text" autoComplete="organization" placeholder="Company name" value={form.company} onChange={set("company")} className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="f-email" className="mb-2 block text-[13px] font-bold text-[#0b3b2c]">
                          Email <span className="text-[#8cbc84]" aria-hidden="true">*</span>
                        </label>
                        <input id="f-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" value={form.email} onChange={set("email")} className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="f-subject" className="mb-2 block text-[13px] font-bold text-[#0b3b2c]">
                          Subject <span className="text-[#8cbc84]" aria-hidden="true">*</span>
                        </label>
                        <input id="f-subject" name="subject" type="text" required placeholder="Advertising inquiry" value={form.subject} onChange={set("subject")} className={inputClass} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="f-message" className="mb-2 block text-[13px] font-bold text-[#0b3b2c]">
                          Message <span className="text-[#8cbc84]" aria-hidden="true">*</span>
                        </label>
                        <textarea id="f-message" name="message" required rows={5} placeholder="Tell us about your brand and advertising goals…" value={form.message} onChange={set("message")} className={`${inputClass} resize-y`} />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full brand-gradient px-7 py-4 text-[15px] font-bold text-white shadow-[0_10px_26px_rgba(140,188,132,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(140,188,132,0.45)] outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] focus-visible:ring-offset-2 sm:w-auto"
                    >
                      Submit Inquiry
                      <Send className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
