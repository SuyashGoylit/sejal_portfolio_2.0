import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1100px] scroll-mt-24 px-6 pb-20 pt-12 text-center md:px-12 md:pb-[120px] md:pt-[80px]"
    >
      <Reveal>
        <div className="mb-3 text-[13px] uppercase tracking-[0.18em] text-ink/70">
          {site.contact.eyebrow}
        </div>
        <h2 className="mx-auto m-0 max-w-[620px] font-serif text-[32px] font-medium italic leading-tight text-ink md:text-[42px]">
          {site.contact.tagline}
        </h2>
        <div className="mx-auto mt-5 h-2.5 w-[60px] bg-accent" />
      </Reveal>

      <Reveal delay={150}>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block border border-accent px-[26px] py-3.5 text-sm font-semibold uppercase tracking-[0.04em] text-accent no-underline transition-colors hover:bg-accent hover:text-paper"
        >
          {site.contact.cta}
        </a>
      </Reveal>
    </section>
  );
}
