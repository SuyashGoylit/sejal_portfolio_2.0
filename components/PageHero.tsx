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
    <section className="bg-navy px-6 pb-[70px] pt-[90px] md:px-12">
      <div className="mx-auto max-w-[1100px]">
        <Reveal
          immediate
          delay={0}
          className="mb-4 text-[13px] uppercase tracking-[0.18em] text-pink"
        >
          {eyebrow}
        </Reveal>
        <Reveal
          as="h1"
          immediate
          delay={120}
          className="m-0 max-w-[700px] font-serif text-5xl font-medium italic text-pink-light md:text-[56px]"
        >
          {title}
        </Reveal>
        {description && (
          <Reveal
            as="p"
            immediate
            delay={240}
            className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-pink-light"
          >
            {description}
          </Reveal>
        )}
      </div>
    </section>
  );
}
