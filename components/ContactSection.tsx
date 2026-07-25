import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1100px] scroll-mt-24 px-6 pb-[120px] pt-[80px] text-center md:px-12"
    >
      <Reveal>
        <div className="mb-3 text-[13px] uppercase tracking-[0.18em] text-pink-light/60">
          {site.contact.eyebrow}
        </div>
        <h2 className="mx-auto m-0 max-w-[620px] font-serif text-[42px] font-medium italic leading-tight text-pink-light">
          {site.contact.tagline}
        </h2>
        <div className="mx-auto mt-5 h-2.5 w-[60px] bg-pink" />
      </Reveal>

      <Reveal delay={150}>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block border border-pink px-[26px] py-3.5 text-sm font-semibold uppercase tracking-[0.04em] text-pink no-underline transition-colors hover:bg-pink hover:text-navy"
        >
          {site.contact.cta}
        </a>
      </Reveal>
    </section>
  );
}
