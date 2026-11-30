import { MessagesSquare, Clapperboard, Lightbulb, ArrowRight } from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import Reveal from "../components/Reveal";
import { CategoryCard, CtaBand, GradientButton, SectionHeading } from "../components/ui";
import { HOME_CATEGORIES, IMAGES, type PageId } from "../data/content";

export default function Home({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <HeroSlider onNavigate={onNavigate} />

      {/* ── Section 2 · Event Coverage ─────────────────────── */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="coverage-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Event Coverage"
            title="A World of"
            accent="Extraordinary Events."
            description="From grand venue openings to major conventions and unforgettable celebrations, we explore the experiences and professionals shaping the special events industry."
          />

          <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-2 lg:gap-8">
            {HOME_CATEGORIES.map((cat, i) => (
              <CategoryCard key={cat.title} category={cat} index={i} onNavigate={onNavigate} />
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <GradientButton onClick={() => onNavigate("coverage")}>
              View All Event Coverage
            </GradientButton>
          </Reveal>
        </div>
      </section>

      {/* ── Section 3 · About the Channel ──────────────────── */}
      <section className="overflow-hidden bg-[#f7fbf9] py-16 sm:py-20 lg:py-24" aria-labelledby="about-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Image with gradient shape */}
            <Reveal className="relative">
              <div
                className="pointer-events-none absolute -left-8 -top-8 h-56 w-56 rounded-[2.5rem] brand-gradient-soft sm:h-64 sm:w-64"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-6 -right-4 h-28 w-28 rounded-full brand-gradient opacity-30 blur-xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(11,59,44,0.16)]">
                <img
                  src={IMAGES.aboutSplit}
                  alt={IMAGES.aboutSplitAlt}
                  loading="lazy"
                  className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[520px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04150f]/30 to-transparent" aria-hidden="true" />
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_16px_40px_rgba(11,59,44,0.16)] sm:left-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl brand-gradient text-white">
                  <Clapperboard className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[14px] font-extrabold text-[#0b3b2c]">Original Programming</span>
                  <span className="block text-[12.5px] font-medium text-[#4a5a53]">Behind the scenes, up close</span>
                </span>
              </div>
            </Reveal>

            {/* Text */}
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#8cbc84]">
                  <span className="h-px w-8 brand-gradient-x" aria-hidden="true" />
                  About Special Events Channel
                </p>
                <h2 id="about-heading" className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0b3b2c] sm:text-4xl lg:text-[42px]">
                  Going{" "}
                  <span className="font-serif font-normal italic brand-text-gradient">Behind the Scenes.</span>
                </h2>
              </Reveal>
              <Reveal delay={90}>
                <p className="mt-6 text-[16px] leading-relaxed text-[#4a5a53] sm:text-[17px]">
                  Our goal is to go behind the scenes of some of today&apos;s most exciting events and
                  conferences, providing consumers and professionals with insights and perspectives to
                  help them make smart decisions affecting their daily lives, businesses and careers.
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-[#4a5a53] sm:text-[17px]">
                  Through industry conversations, event coverage and original programming, we highlight
                  the experiences and professional practices that make this exciting industry what it is.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <ul className="mt-7 space-y-3.5">
                  {[
                    "Behind-the-scenes event coverage",
                    "Industry conversations & perspectives",
                    "Original programming & professional insight",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[15px] font-semibold text-[#0b3b2c]">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e2f1e9] text-[#8cbc84]">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={220} className="mt-9">
                <GradientButton onClick={() => onNavigate("about")}>Learn More</GradientButton>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4 · Industry Conversations ─────────────── */}
      <section className="relative overflow-hidden brand-gradient-soft py-16 sm:py-20" aria-labelledby="conversations-heading">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/50 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-[#8cbc84]/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#8cbc84] shadow-[0_12px_30px_rgba(11,59,44,0.12)]">
              <MessagesSquare className="h-7 w-7" />
            </span>
            <h2 id="conversations-heading" className="mt-6 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0b3b2c] sm:text-4xl">
              Conversations. Perspectives.{" "}
              <span className="font-serif font-normal italic brand-text-gradient">Industry Insights.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-[#33544a] sm:text-lg">
              Join us for conversations and perspectives from professionals across the industry,
              exploring business practices, experiences and ideas shaping the world of special events.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {["Business Practices", "Experiences", "Ideas & Innovation"].map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center gap-2 rounded-full border border-[#8cbc84]/25 bg-white/80 px-4 py-2 text-[13px] font-bold text-[#0b3b2c] backdrop-blur-sm"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-[#8cbc84]" />
                  {topic}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Section 5 · Advertising CTA ────────────────────── */}
      <CtaBand onNavigate={onNavigate} />
    </>
  );
}
