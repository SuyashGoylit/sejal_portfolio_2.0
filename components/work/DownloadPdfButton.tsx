import DownloadIcon from "@/components/DownloadIcon";

/** Downloads the build-time PDF of a work sample (served by app/work/[slug]/pdf). */
export default function DownloadPdfButton({ slug, title }: { slug: string; title: string }) {
  return (
    <a
      href={`/work/${slug}/pdf`}
      download={`sejal-vijay-${slug}.pdf`}
      aria-label={`Download PDF: ${title}`}
      className="inline-flex shrink-0 items-center gap-2 bg-accent px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-paper no-underline transition-colors hover:bg-accent-strong"
    >
      <DownloadIcon />
      <span>
        <span className="hidden sm:inline">Download </span>PDF
      </span>
    </a>
  );
}
