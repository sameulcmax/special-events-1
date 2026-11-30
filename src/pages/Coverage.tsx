import Reveal from "../components/Reveal";
import { CategoryCard, CtaBand, PageHero, SectionHeading } from "../components/ui";
import { COVERAGE_CATEGORIES, IMAGES, type PageId } from "../data/content";

export default function Coverage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Event Coverage"
        title="Explore the World of"
        accent="Special Events."
        description="From hotel and resort openings to major conventions, arenas, award ceremonies and benefit galas, discover the diverse experiences that make the events industry extraordinary."
        image={IMAGES.coverageHero}
        imageAlt={IMAGES.coverageHeroAlt}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="categories-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Coverage Categories"
            title="What We"
            accent="Cover."
            description="Seven windows into the special events industry — from grand openings and mega-events to the arenas, stages and celebrations that bring people together."
          />

          <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-2 lg:gap-8">
            {COVERAGE_CATEGORIES.map((cat, i) => (
              <CategoryCard
                key={cat.title}
                category={cat}
                index={i}
                wide={i === COVERAGE_CATEGORIES.length - 1}
              />
            ))}
          </div>

          <Reveal className="mx-auto mt-14 max-w-3xl rounded-[2rem] brand-gradient-soft p-8 text-center sm:p-10">
            <h3 className="text-2xl font-extrabold tracking-tight text-[#0b3b2c]">
              The People, Places &amp; Experiences{" "}
              <span className="font-serif font-normal italic brand-text-gradient">Behind the Industry.</span>
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#33544a]">
              Every category is a story of preparation, professionalism and celebration. Special Events
              Channel goes behind the scenes to share those stories with consumers and professionals alike.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand onNavigate={onNavigate} />
    </>
  );
}
