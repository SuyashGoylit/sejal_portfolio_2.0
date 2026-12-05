import Reveal from "@/components/Reveal";
import ResumeButton from "@/components/ResumeButton";
import { experience } from "@/lib/experience";

// Static column-count classes so Tailwind's scanner keeps them (no dynamic strings).
const COLS: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
};

export default function ExperienceList() {
  const colsClass = COLS[experience.length] ?? "md:grid-cols-3";

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1100px] scroll-mt-24 px-6 py-20 md:px-12 md:py-[120px]"
    >
      <Reveal className="mb-12 text-center md:mb-20">
        <div className="mb-3 text-[13px] uppercase tracking-[0.18em] text-ink/70">
          Experience
        </div>
        <h2 className="m-0 font-serif text-[32px] font-medium italic leading-tight text-ink md:text-[42px]">
          Where I&apos;ve worked
        </h2>
        <div className="mx-auto mt-5 h-2.5 w-[60px] bg-accent" />
      </Reveal>

      <ol className={`grid grid-cols-1 gap-y-10 md:gap-x-20 md:gap-y-16 ${colsClass}`}>
        {experience.map((role, i) => (
          <Reveal
            as="li"
            key={role.company}
            delay={120 + i * 90}
            className="flex flex-col items-center text-center"
          >
            <span className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/70">
              {role.dates}
            </span>
            <span className="font-serif text-[22px] font-medium leading-tight md:text-[26px] text-ink">
              {role.company}
            </span>
            <span className="mt-1.5 text-[14px] text-ink/70">
              {role.title}
            </span>
          </Reveal>
        ))}
      </ol>

      {/* Fades in just after the last role's stagger. */}
      <Reveal delay={120 + experience.length * 90} className="mt-12 text-center md:mt-16">
        <ResumeButton />
      </Reveal>
    </section>
  );
}
