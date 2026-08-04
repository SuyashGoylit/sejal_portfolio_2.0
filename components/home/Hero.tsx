import Image from "next/image";
import Reveal from "@/components/Reveal";
import GreetingIntro from "@/components/home/GreetingIntro";
import { site } from "@/lib/site";

export default function Hero() {
  const [first, last] = site.name.split(" ");

  return (
    <section className="relative flex min-h-[96vh] flex-col items-center justify-center overflow-hidden bg-navy px-8 pb-16 pt-[120px] text-center">
      {/* Greeting: appears centered, then glides to its top-left resting spot */}
      <GreetingIntro />

      {/* Right handwritten margin note */}
      <Reveal
        immediate
        delay={2500}
        duration={850}
        className="absolute right-[7%] top-28 z-[6] rotate-[3deg] font-hand text-[24px] font-semibold text-pink-light/85"
      >
        3 years in, still curious
      </Reveal>

      {/* "this is" kicker */}
      <Reveal
        immediate
        delay={1850}
        duration={850}
        className="relative z-[3] -mb-3.5 rotate-[-3deg] font-hand text-[32px] font-semibold text-pink"
      >
        this is
      </Reveal>

      {/* Display name */}
      <Reveal
        immediate
        delay={1950}
        duration={900}
        className="relative z-[1] flex flex-col items-center leading-[0.76]"
      >
        <span className="rotate-[-2deg] font-display text-[clamp(64px,13vw,180px)] font-extrabold tracking-[0.01em] text-pink">
          {first?.toUpperCase()}
        </span>
        <span className="mt-2 rotate-[2deg] font-display text-[clamp(64px,13vw,180px)] font-extrabold tracking-[0.01em] text-pink">
          {last?.toUpperCase()}
        </span>
      </Reveal>

      {/* Cutout photo, overlapping the name */}
      <Reveal
        immediate
        delay={2250}
        duration={900}
        className="relative z-[5] mt-[calc(-0.29*min(320px,58vw))] w-[min(320px,58vw)]"
      >
        {/* Soft raspberry halo so she separates from the cream */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[34%] -z-10 h-[58%] w-[78%] -translate-x-1/2 rounded-full bg-pink/15 blur-[70px]"
        />
        <Image
          src="/images/sejal-hero.webp"
          alt={site.name}
          width={900}
          height={1261}
          priority
          className="h-full w-full object-contain [filter:drop-shadow(0_30px_45px_rgba(181,81,99,0.28))]"
        />
      </Reveal>

      <Reveal
        as="p"
        immediate
        delay={2700}
        duration={850}
        className="relative z-[6] mt-7 max-w-[460px] text-base leading-relaxed text-pink-light/85"
      >
        {site.tagline}
      </Reveal>
    </section>
  );
}
