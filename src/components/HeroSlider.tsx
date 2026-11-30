import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES, type PageId } from "../data/content";

const AUTOPLAY_MS = 5500;

export default function HeroSlider({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);
  const reducedMotion = useRef(false);

  const goTo = useCallback((i: number) => {
    setIndex(() => (i + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;
    timer.current = window.setTimeout(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), AUTOPLAY_MS);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, paused]);

  const slide = HERO_SLIDES[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      className="relative isolate w-full overflow-hidden bg-[#072a1f]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="relative h-[440px] sm:h-[480px] lg:h-[580px] xl:h-[610px]">
        {HERO_SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.headline}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <img
                src={s.image}
                alt={s.imageAlt}
                loading={i === 0 ? "eager" : "lazy"}
                className={`h-full w-full object-cover ${active ? "hero-zoom" : ""}`}
              />
            </div>
          );
        })}

        {/* Readability overlays — dark + a whisper of brand green at the base */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04150f]/85 via-[#04150f]/45 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#04150f]/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 brand-gradient-x opacity-90"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="pointer-events-none absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div key={index} className="pointer-events-auto max-w-2xl">
            <p className="animate-slide-up inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8cbc84]" aria-hidden="true" />
              {slide.eyebrow}
            </p>
            <h1 className="animate-slide-up mt-5 text-[34px] font-extrabold leading-[1.08] tracking-tight text-white [animation-delay:80ms] sm:text-5xl lg:text-[56px]">
              {slide.headline}{" "}
              <span className="font-serif font-normal italic text-[#8cbc84]">{slide.headlineAccent}</span>
            </h1>
            <p className="animate-slide-up mt-5 max-w-xl text-[16px] leading-relaxed text-white/85 [animation-delay:160ms] sm:text-lg">
              {slide.description}
            </p>
            <div className="animate-slide-up mt-8 [animation-delay:240ms]">
              <button
                type="button"
                onClick={() => onNavigate(slide.target)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-[#0b3b2c] shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#072a1f]"
              >
                {slide.buttonLabel}
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Dots */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.headline}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}: ${s.headlineAccent}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  i === index ? "w-10 bg-white" : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            ))}
            <span className="ml-3 hidden text-[12px] font-bold tracking-[0.2em] text-white/70 sm:block" aria-hidden="true">
              0{index + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#0b3b2c] outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#0b3b2c] outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
