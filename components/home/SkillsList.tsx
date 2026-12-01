import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { skills, type Skill } from "@/lib/skills";

// Word-cloud size + brightness per importance weight.
const WEIGHT: Record<Skill["weight"], string> = {
  4: "text-[24px] sm:text-[34px] md:text-[40px] font-semibold text-ink",
  3: "text-[19px] sm:text-[25px] md:text-[29px] font-semibold text-ink/90",
  2: "text-[15px] sm:text-[18px] md:text-[21px] font-medium text-ink/80",
  1: "text-[13px] md:text-[15px] font-medium text-ink/70",
};

export default function SkillsList() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-[1100px] scroll-mt-24 px-6 pb-20 pt-[40px] md:px-12 md:pb-[120px]"
    >
      <Reveal className="mb-10 text-center md:mb-16">
        <div className="mb-3 text-[13px] uppercase tracking-[0.18em] text-ink/70">
          Skills
        </div>
        <h2 className="m-0 font-serif text-[32px] font-medium italic leading-tight text-ink md:text-[42px]">
          What the work has taught me
        </h2>
        <div className="mx-auto mt-5 h-2.5 w-[60px] bg-accent" />
      </Reveal>

      <ul className="mx-auto flex max-w-[980px] flex-wrap items-center justify-center gap-x-5 gap-y-3 text-center md:gap-x-10 md:gap-y-4">
        {skills.map((skill, i) => {
          // Deterministic per-word drift (no Math.random → SSR-safe), varied so
          // the words float independently. Negative delay desyncs them at once.
          const floatStyle = {
            "--fx": `${((i * 37) % 11) - 5}px`,
            "--fy": `${((i * 53) % 13) - 6}px`,
            "--fr": `${((((i * 29) % 7) - 3) * 0.5).toFixed(1)}deg`,
            "--fd": `${5 + (i % 5) * 0.9}s`,
            "--fdelay": `${(-((i * 7) % 40) / 10).toFixed(1)}s`,
          } as CSSProperties;
          return (
            <Reveal
              as="li"
              key={skill.label}
              delay={100 + Math.min(i, 14) * 40}
              className="leading-none"
            >
              <span className="skill-float inline-block" style={floatStyle}>
                <span
                  className={`inline-block cursor-default leading-tight transition-colors duration-300 ease-out hover:text-accent ${WEIGHT[skill.weight]}`}
                >
                  {skill.label}
                </span>
              </span>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
