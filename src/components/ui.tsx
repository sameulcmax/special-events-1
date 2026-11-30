import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import type { Category, PageId } from "../data/content";

/* ── Section heading ──────────────────────────────────────── */
export function SectionHeading({
  label,
  title,
  accent,
  description,
  align = "center",
  dark = false,
}: {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.26em] ${
          dark ? "text-[#8cbc84]" : "text-[#8cbc84]"
        }`}
      >
        <span className="h-px w-8 brand-gradient-x" aria-hidden="true" />
        {label}
        {centered && <span className="h-px w-8 brand-gradient-x" aria-hidden="true" />}
      </p>
      <h2
        className={`mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[42px] ${
          dark ? "text-white" : "text-[#0b3b2c]"
        }`}
      >
        {title}{" "}
        {accent && <span className="font-serif font-normal italic brand-text-gradient">{accent}</span>}
      </h2>
      {description && (
        <p className={`mt-5 text-[16px] leading-relaxed sm:text-lg ${dark ? "text-white/75" : "text-[#4a5a53]"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/* ── Buttons ──────────────────────────────────────────────── */
export function GradientButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 rounded-full brand-gradient px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_26px_rgba(140,188,132,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(140,188,132,0.45)] outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] focus-visible:ring-offset-2 ${className}`}
    >
      {children}
      <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
}

export function OutlineButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 rounded-full border-2 border-[#0b3b2c]/15 bg-white px-7 py-3.5 text-[15px] font-bold text-[#0b3b2c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8cbc84] hover:text-[#8cbc84] outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] focus-visible:ring-offset-2 ${className}`}
    >
      {children}
      <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
}

/* ── Large category card ──────────────────────────────────── */
export function CategoryCard({
  category,
  index = 0,
  onNavigate,
  wide = false,
}: {
  category: Category;
  index?: number;
  onNavigate?: (p: PageId) => void;
  wide?: boolean;
}) {
  return (
    <Reveal as="article" delay={(index % 2) * 90} className={wide ? "md:col-span-2" : ""}>
      <div className="group h-full overflow-hidden rounded-3xl border border-[#e6f0ea] bg-white shadow-[0_10px_36px_rgba(11,59,44,0.06)] transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(11,59,44,0.12)]">
        <div className={`relative overflow-hidden ${wide ? "h-[300px] sm:h-[360px] lg:h-[400px]" : "h-[280px] sm:h-[320px] lg:h-[360px]"}`}>
          <img
            src={category.image}
            alt={category.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04150f]/35 via-transparent to-transparent opacity-80"
            aria-hidden="true"
          />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0b3b2c] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full brand-gradient" aria-hidden="true" />
            Coverage
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 p-6 sm:p-7">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-[#0b3b2c] sm:text-[22px]">
              {category.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4a5a53]">{category.description}</p>
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("coverage")}
              aria-label={`Explore ${category.title} coverage`}
              className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d9ece1] text-[#8cbc84] transition-all duration-200 hover:border-transparent hover:bg-[#8cbc84] hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84]"
            >
              <ArrowUpRight className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="h-1 brand-gradient-x opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
      </div>
    </Reveal>
  );
}

/* ── Inner-page hero ──────────────────────────────────────── */
export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#072a1f]">
      <div className="relative h-[380px] sm:h-[440px] lg:h-[500px]">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04150f]/85 via-[#04150f]/50 to-[#04150f]/10" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04150f]/75 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 brand-gradient-x" aria-hidden="true" />
      </div>
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="animate-slide-up inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8cbc84]" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="animate-slide-up mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white [animation-delay:80ms] sm:text-5xl lg:text-[54px]">
              {title}{" "}
              <span className="font-serif font-normal italic text-[#8cbc84]">{accent}</span>
            </h1>
            <p className="animate-slide-up mt-5 max-w-xl text-[16px] leading-relaxed text-white/85 [animation-delay:160ms] sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Advertising CTA band ─────────────────────────────────── */
export function CtaBand({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <section className="relative overflow-hidden brand-gradient">
      {/* Decorative rings */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[28px] border-white/15" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border-[36px] border-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-white/85">
            Advertising Opportunities
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Connect With the{" "}
            <span className="font-serif font-normal italic">Special Events Industry.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/90 sm:text-lg">
            Interested in reaching audiences within the world of special events, meetings,
            conventions and professional experiences? Discover advertising opportunities with
            Special Events Channel.
          </p>
          <div className="mt-9">
            <button
              type="button"
              onClick={() => onNavigate("advertising")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-[#0b3b2c] shadow-[0_14px_34px_rgba(7,42,31,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(7,42,31,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#8cbc84]"
            >
              Advertising Opportunities
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
