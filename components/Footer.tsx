import Link from "next/link";
import { Fragment } from "react";
import DownloadIcon from "@/components/DownloadIcon";
import { site } from "@/lib/site";

/**
 * Resume download link. Rendered twice with complementary visibility: in the
 * left column on mobile (text only, after Work Samples), first in the right-hand
 * row on desktop (with the download icon, like LinkedIn / Email).
 */
function ResumeLink({
  className,
  icon = true,
}: {
  className: string;
  icon?: boolean;
}) {
  return (
    <a
      href={site.resume.href}
      download={site.resume.filename}
      aria-label={`Download ${site.name}'s resume (PDF)`}
      className={`items-center gap-2 text-[15px] text-paper no-underline transition-colors hover:text-paper/70 focus-visible:outline-paper ${className}`}
    >
      {icon && <DownloadIcon className="h-4 w-4" />}
      {site.resume.label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-8 md:px-12">
      <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:flex md:items-center md:justify-between md:gap-4">
        {/* Mobile only: the page links, repeated at the bottom of the page */}
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 md:hidden">
          {site.nav.map((link, i) => (
            <Fragment key={link.href}>
              <Link
                href={link.href}
                className="text-[15px] font-medium text-paper no-underline transition-colors hover:text-paper/70 focus-visible:outline-paper"
              >
                {link.label}
              </Link>
              {/* Resume sits between Work Samples and About. */}
              {i === 0 && (
                <ResumeLink className="inline-flex font-medium" icon={false} />
              )}
            </Fragment>
          ))}
        </nav>

        <span className="order-last col-span-2 text-left text-[15px] text-paper/70 md:order-none">
          &copy; {site.copyrightYear} {site.name}
        </span>

        <div className="flex flex-col items-end gap-3 md:flex-row md:items-center md:gap-6">
          <ResumeLink className="hidden md:inline-flex" />

          <a
            href={site.linkedin.href}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-2 text-[15px] text-paper transition-colors hover:text-paper/70 focus-visible:outline-paper"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.3c0-1.26-.02-2.9-1.77-2.9-1.78 0-2.05 1.38-2.05 2.8V21h-4V9z" />
            </svg>
            LinkedIn
          </a>

          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
            className="inline-flex items-center gap-2 text-[15px] text-paper transition-colors hover:text-paper/70 focus-visible:outline-paper"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
