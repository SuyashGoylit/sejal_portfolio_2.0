import Link from "next/link";
import type { WorkMeta } from "@/lib/work.types";

export default function WorkCard({ work }: { work: WorkMeta }) {
  return (
    <Link
      href={`/work/${work.slug}`}
      className="flex h-full min-h-[220px] flex-col justify-between gap-7 bg-paper p-6 md:min-h-[260px] md:p-8 text-ink no-underline transition-colors hover:bg-surface"
    >
      <div>
        <span className="mb-[18px] inline-block bg-accent px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-paper">
          {work.type}
        </span>
        <div className="mb-2.5 font-serif text-2xl font-medium leading-[1.25] text-ink">
          {work.title}
        </div>
        <p className="m-0 text-[14.5px] leading-[1.6] text-ink/70">
          {work.description}
        </p>
      </div>
      <span className="text-[13px] font-semibold uppercase tracking-[0.04em] text-accent">
        Read sample &rarr;
      </span>
    </Link>
  );
}
