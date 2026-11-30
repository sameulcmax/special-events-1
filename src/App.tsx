import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Coverage from "./pages/Coverage";
import Advertising from "./pages/Advertising";
import { PAGE_META, type PageId } from "./data/content";

const VALID_PAGES: PageId[] = ["home", "about", "coverage", "advertising"];

function pageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, "") as PageId;
  return VALID_PAGES.includes(raw) ? raw : "home";
}

export default function App() {
  const [page, setPage] = useState<PageId>(() => pageFromHash());

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    if (window.location.hash !== `#${next}`) {
      window.history.replaceState(null, "", `#${next}`);
    }
  }, []);

  /* Keep in sync with browser back/forward + hash edits */
  useEffect(() => {
    const onHashChange = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  /* Scroll to top + SEO title/meta per page */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const meta = PAGE_META[page];
    document.title = meta.title;
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
  }, [page]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0b3b2c] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header page={page} onNavigate={navigate} />
      <main id="main" className="flex-1">
        {page === "home" && <Home onNavigate={navigate} />}
        {page === "about" && <About onNavigate={navigate} />}
        {page === "coverage" && <Coverage onNavigate={navigate} />}
        {page === "advertising" && <Advertising onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
