import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { NAV_ITEMS, type PageId } from "../data/content";

interface Props {
  page: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Header({ page, onNavigate }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [page]);

  const go = (id: PageId) => onNavigate(id);

  return (
    <header
      className={`sticky top-0 z-50 brand-gradient-header transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_rgba(11,59,44,0.08)]" : "shadow-none"
      } border-b border-[#e6f0ea]`}
    >
      <div className="mx-auto flex h-[92px] max-w-7xl items-center justify-between gap-4 px-4 sm:h-[104px] sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => go("home")}
          aria-label="Special Events Channel — Home"
          className="shrink-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] focus-visible:ring-offset-2"
        >
          <Logo variant="transparent" />
        </button>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] ${
                  active ? "text-[#0b3b2c]" : "text-[#4a5a53] hover:text-[#0b3b2c]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full brand-gradient-x transition-all duration-300 ${
                    active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-50"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => go("advertising")}
            className="group ml-3 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[14px] font-bold text-[#0b3b2c] shadow-[0_8px_20px_rgba(7,42,31,0.18)] transition-transform duration-200 hover:-translate-y-px hover:shadow-[0_10px_24px_rgba(7,42,31,0.24)] outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          >
            Advertise
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d9ece1] text-[#0b3b2c] outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="animate-menu-in border-t border-white/20 brand-gradient-header px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-[16px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] ${
                      active
                        ? "bg-[#eef7f2] text-[#0b3b2c]"
                        : "text-[#4a5a53] hover:bg-[#f4faf7] hover:text-[#0b3b2c]"
                    }`}
                  >
                    {item.label}
                    {active && <span className="h-2 w-2 rounded-full brand-gradient" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => go("advertising")}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-[15px] font-bold text-[#0b3b2c] shadow-[0_8px_20px_rgba(7,42,31,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          >
            Advertise With Us
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </header>
  );
}
