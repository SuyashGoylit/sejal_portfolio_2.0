import DownloadIcon from "@/components/DownloadIcon";
import { site } from "@/lib/site";

const VARIANTS = {
  // Matches the Hero / Contact CTAs.
  outline:
    "border border-accent text-accent hover:bg-accent hover:text-paper",
  filled: "border border-accent bg-accent text-paper hover:bg-accent-strong",
} as const;

/** Downloads Sejal's resume PDF (site.resume) directly, without opening a viewer. */
export default function ResumeButton({
  variant = "outline",
}: {
  variant?: keyof typeof VARIANTS;
}) {
  return (
    <a
      href={site.resume.href}
      download={site.resume.filename}
      aria-label={`${site.resume.label} (PDF)`}
      className={`inline-flex items-center gap-2.5 px-[26px] py-3.5 text-sm font-semibold uppercase tracking-[0.04em] no-underline transition-colors ${VARIANTS[variant]}`}
    >
      <DownloadIcon className="h-4 w-4" />
      {site.resume.label}
    </a>
  );
}
