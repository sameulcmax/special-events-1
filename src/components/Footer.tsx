import Logo from "./Logo";
import { NAV_ITEMS, type PageId } from "../data/content";

interface Props {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
          {/* Brand */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              aria-label="Special Events Channel — Home"
              className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84]"
            >
              <Logo variant="light" />
            </button>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
              Your connection to some of the most exciting events, meetings, conferences and
              experiences across the special events industry.
            </p>
            <div className="mt-6 h-1 w-16 rounded-full brand-gradient-x" aria-hidden="true" />
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#8cbc84]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[15px] font-medium text-white/80 transition-colors hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-[#8cbc84] rounded"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coverage */}
          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#8cbc84]">
              Event Coverage
            </h3>
            <ul className="mt-5 space-y-3 text-[15px] font-medium text-white/80">
              <li>Hotel &amp; Resort Openings</li>
              <li>Mega-Events &amp; Conventions</li>
              <li>Arenas &amp; Stadiums</li>
              <li>Auto Shows</li>
              <li>Award Ceremonies &amp; Benefit Galas</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-[13px] text-white/55 sm:flex-row sm:items-center">
          <p>© {year} Special Events Channel. All rights reserved.</p>
          <p>Conversations. Perspectives. Industry Insights.</p>
        </div>
      </div>
    </footer>
  );
}
