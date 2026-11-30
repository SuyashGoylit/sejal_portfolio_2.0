import Image from "next/image";
import Reveal from "@/components/Reveal";
import GreetingIntro from "@/components/home/GreetingIntro";
import { site } from "@/lib/site";

export default function Hero() {
  const [first, last] = site.name.split(" ");

  return (
    <section className="relative flex min-h-[96vh] flex-col items-center justify-center overflow-hidden bg-paper px-8 pb-16 pt-[120px] text-center">
      {/* Greeting: appears centered, then glides to its top-left resting spot */}
      <GreetingIntro />

      {/* Right handwritten margin note */}
      <Reveal
        immediate
        delay={2500}
        duration={850}
        className="absolute right-[7%] top-28 z-[6] rotate-[3deg] font-hand text-[24px] font-semibold text-ink/85"
      >
        Turning complexity into clarity.
      </Reveal>

      {/* "this is" kicker */}
      <Reveal
        immediate
        delay={1850}
        duration={850}
        className="relative z-[3] -mb-3.5 rotate-[-3deg] font-hand text-[32px] font-semibold text-accent"
      >
        this is
      </Reveal>

      {/*
        Display name. Each line is its own Reveal (its own stacking context) so
        the photo can sit between them: SEJAL behind (z-1), VIJAY in front (z-6).
      */}
      <Reveal
        immediate
        delay={1950}
        duration={900}
        className="relative z-[1] flex flex-col items-center leading-[0.76]"
      >
        <span className="rotate-[-2deg] font-display text-[clamp(64px,13vw,180px)] font-extrabold tracking-[0.01em] text-accent">
          {first?.toUpperCase()}
        </span>
      </Reveal>

      <Reveal
        immediate
        delay={1950}
        duration={900}
        className="relative z-[6] flex flex-col items-center leading-[0.76]"
      >
        <span className="mt-2 rotate-[2deg] font-display text-[clamp(64px,13vw,180px)] font-extrabold tracking-[0.01em] text-accent">
          {last?.toUpperCase()}
        </span>
      </Reveal>

      {/* Cutout photo (z-5), sandwiched between SEJAL (behind) and VIJAY (in front) */}
      <Reveal
        immediate
        delay={2250}
        duration={900}
        className="relative z-[5] mt-[-22%] w-[min(320px,58vw)]"
      >
        <Image
          src="/images/sejal-cutout.png"
          alt={site.name}
          width={433}
          height={577}
          priority
          className="h-full w-full object-contain [filter:drop-shadow(0_30px_45px_color-mix(in_srgb,var(--color-ink)_22%,transparent))]"
        />
      </Reveal>

      <Reveal
        as="p"
        immediate
        delay={2700}
        duration={850}
        className="relative z-[6] mt-7 max-w-[460px] text-base leading-relaxed text-ink/85"
      >
        {site.tagline}
      </Reveal>
    </section>
  );
}
