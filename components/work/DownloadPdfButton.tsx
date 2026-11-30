/** Downloads the build-time PDF of a work sample (served by app/work/[slug]/pdf). */
export default function DownloadPdfButton({ slug, title }: { slug: string; title: string }) {
  return (
    <a
      href={`/work/${slug}/pdf`}
      download={`sejal-vijay-${slug}.pdf`}
      aria-label={`Download PDF: ${title}`}
      className="inline-flex shrink-0 items-center gap-2 bg-accent px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-paper no-underline transition-colors hover:bg-accent-strong"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" />
      </svg>
      <span>
        <span className="hidden sm:inline">Download </span>PDF
      </span>
    </a>
  );
}
