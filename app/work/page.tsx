import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import WorkCard from "@/components/work/WorkCard";
import { getWorkByCategory } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work Samples",
  description:
    "Selected writing — B2B blogs, scripts, newsletters, SOPs and thought-leadership pieces by Sejal Vijay.",
};

export default function WorkSamplesPage() {
  const groups = getWorkByCategory();

  return (
    <>
      <PageHero
        eyebrow="Selected Writing"
        title="Work Samples"
        description="A mix of scripts, B2B blogs, newsletters and long-form business writing — grouped by the kind of work."
      />

      <div className="mx-auto max-w-[1100px] px-6 pb-[120px] pt-[90px] md:px-12">
        {groups.map((group) => (
          <section key={group.category} className="mb-16 last:mb-0">
            <Reveal className="mb-6 flex items-baseline gap-[18px]">
              <h2 className="m-0 font-serif text-[28px] font-medium text-pink-light">
                {group.category}
              </h2>
              <div className="h-2 w-[44px] bg-pink" />
            </Reveal>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[2px] bg-pink">
              {group.items.map((work, i) => (
                <Reveal as="div" key={work.slug} delay={i * 80} className="h-full">
                  <WorkCard work={work} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
