import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SkillCloud from "@/components/about/SkillCloud";
import { about } from "@/lib/about";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "The person behind the words — Sejal Vijay, technical content writer based in Bengaluru.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="The Person Behind the Words" title="About Me" />

      <section className="mx-auto grid max-w-[1100px] gap-16 px-6 pb-[100px] pt-[90px] md:grid-cols-[320px_1fr] md:px-12">
        <Reveal>
          <div className="flex aspect-[4/5] w-full items-end justify-center bg-pink p-5">
            <Image
              src="/images/sejal-cutout.png"
              alt={site.name}
              width={433}
              height={577}
              className="h-full w-full object-contain"
            />
          </div>
        </Reveal>

        <div>
          <Reveal
            as="p"
            delay={120}
            className="m-0 mb-7 max-w-[620px] font-serif text-[28px] italic leading-[1.4] text-pink-light"
          >
            {about.lede}
          </Reveal>
          <Reveal
            as="p"
            delay={220}
            className="m-0 mb-10 max-w-[620px] text-base leading-[1.7] text-pink-light/75"
          >
            {about.body}
          </Reveal>

          <Reveal delay={320}>
            <div className="mb-4 text-[13px] uppercase tracking-[0.1em] text-pink-light/60">
              Skills &amp; Tools
            </div>
            <SkillCloud skills={about.skills} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
