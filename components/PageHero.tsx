import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

/**
 * The cream page hero at the top of the About and Work Samples pages:
 * an uppercase eyebrow, a large serif-italic title, and an optional lead line.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <section className="bg-paper px-6 pb-12 pt-20 md:px-12 md:pb-[70px] md:pt-[90px]">
      <div className="mx-auto max-w-[1100px]">
        <Reveal
          immediate
          delay={0}
          className="mb-4 text-[13px] uppercase tracking-[0.18em] text-accent"
        >
          {eyebrow}
        </Reveal>
        <Reveal
          as="h1"
          immediate
          delay={120}
          className="m-0 max-w-[700px] font-serif text-4xl font-medium italic text-ink md:text-[56px]"
        >
          {title}
        </Reveal>
        {description && (
          <Reveal
            as="p"
            immediate
            delay={240}
            className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-ink"
          >
            {description}
          </Reveal>
        )}
      </div>
    </section>
  );
}
