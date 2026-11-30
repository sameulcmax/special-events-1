import { Sparkles, MessagesSquare, Users } from "lucide-react";
import Reveal from "../components/Reveal";
import { CtaBand, GradientButton, OutlineButton, PageHero, SectionHeading } from "../components/ui";
import { IMAGES, type PageId } from "../data/content";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Events & Experiences",
    description: "Exploring exciting events, conventions, venues and extraordinary experiences.",
  },
  {
    icon: MessagesSquare,
    title: "Industry Perspectives",
    description: "Sharing insights and discussions about professional practices and the events industry.",
  },
  {
    icon: Users,
    title: "Professionals & Ideas",
    description: "Highlighting the professionals, businesses and ideas contributing to the industry.",
  },
];

export default function About({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Welcome to"
        accent="Special Events Channel."
        description="Discover the world of special events, meetings, conferences and extraordinary experiences through Special Events Channel."
        image={IMAGES.aboutHero}
        imageAlt={IMAGES.aboutHeroAlt}
      />

      {/* ── Our Mission ────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="mission-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Mission"
            title="Our Goal Is to Go"
            accent="Behind the Scenes."
          />
          <Reveal delay={100}>
            <div className="relative mt-10 rounded-[2rem] border border-[#e6f0ea] bg-[#f7fbf9] p-7 sm:p-10">
              <span className="absolute left-0 top-8 h-16 w-1.5 rounded-r-full brand-gradient" aria-hidden="true" />
              <p className="text-[17px] leading-relaxed text-[#33544a] sm:text-lg">
                Our goal is to go behind the scenes of some of today&apos;s most exciting events and
                conferences to provide consumers and professionals with insights, information and
                perspectives that help them make smart decisions affecting their daily lives,
                businesses and careers.
              </p>
              <p className="mt-5 text-[17px] leading-relaxed text-[#33544a] sm:text-lg">
                We also aim to bring original programming that highlights the exciting profession and
                the people, experiences and business practices behind it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── What We Cover ──────────────────────────────────── */}
      <section className="bg-[#f7fbf9] py-16 sm:py-20 lg:py-24" aria-labelledby="cover-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Cover"
            title="Three Windows Into"
            accent="the Industry."
            description="Special Events Channel brings together the events, the perspectives and the people that make this industry extraordinary."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 100}>
                <article className="group h-full rounded-3xl border border-[#e6f0ea] bg-white p-8 shadow-[0_10px_36px_rgba(11,59,44,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(11,59,44,0.12)]">
                  <div className="h-1.5 w-14 rounded-full brand-gradient-x" aria-hidden="true" />
                  <span className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef7f2] text-[#8cbc84] transition-colors duration-300 group-hover:bg-[#8cbc84] group-hover:text-white">
                    <pillar.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#0b3b2c]">{pillar.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4a5a53]">{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GradientButton onClick={() => onNavigate("coverage")}>
              Explore Event Coverage
            </GradientButton>
            <OutlineButton onClick={() => onNavigate("advertising")}>Advertising Opportunities</OutlineButton>
          </Reveal>
        </div>
      </section>

      <CtaBand onNavigate={onNavigate} />
    </>
  );
}
