import Reveal from "@/components/Reveal";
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
      className="mx-auto max-w-[1100px] scroll-mt-24 px-6 py-[120px] md:px-12"
    >
      <Reveal className="mb-20 text-center">
        <div className="mb-3 text-[13px] uppercase tracking-[0.18em] text-pink-light/60">
          Experience
        </div>
        <h2 className="m-0 font-serif text-[42px] font-medium italic text-pink-light">
          Where I&apos;ve worked
        </h2>
        <div className="mx-auto mt-5 h-2.5 w-[60px] bg-pink" />
      </Reveal>

      <ol className={`grid grid-cols-1 gap-y-16 md:gap-x-20 ${colsClass}`}>
        {experience.map((role, i) => (
          <Reveal
            as="li"
            key={role.company}
            delay={120 + i * 90}
            className="flex flex-col items-center text-center"
          >
            <span className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-pink-light/55">
              {role.dates}
            </span>
            <span className="font-serif text-[26px] font-medium leading-tight text-pink-light">
              {role.company}
            </span>
            <span className="mt-1.5 text-[14px] text-pink-light/70">
              {role.title}
            </span>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
