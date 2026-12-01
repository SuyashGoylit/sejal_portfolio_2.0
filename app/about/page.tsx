import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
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

      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 pb-20 pt-14 md:grid-cols-[320px_1fr] md:gap-16 md:px-12 md:pb-[100px] md:pt-[90px]">
        <Reveal>
          {/* Soft block acts as a mat around the photo, which fills the inset. */}
          <div className="mx-auto aspect-[4/5] w-full max-w-[360px] bg-soft p-5 md:max-w-none">
            <Image
              src="/images/sejal-about.jpg"
              alt={site.name}
              width={1200}
              height={1600}
              sizes="(min-width: 768px) 320px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal
            as="p"
            delay={120}
            className="m-0 mb-7 max-w-[620px] font-serif text-[22px] italic leading-[1.4] md:text-[28px] text-ink"
          >
            {about.lede}
          </Reveal>
          <Reveal
            as="p"
            delay={220}
            className="m-0 max-w-[620px] text-base leading-[1.7] text-ink/75"
          >
            {about.body}
          </Reveal>
        </div>
      </section>
    </>
  );
}
