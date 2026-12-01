import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { getWorkBySlug, getWorkSlugs } from "@/lib/work";
import { mdxComponents } from "@/components/mdx/MDXComponents";
import DownloadPdfButton from "@/components/work/DownloadPdfButton";

export const dynamicParams = false;

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};
  return {
    title: work.meta.title,
    description: work.meta.description,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const { meta, body } = work;

  const { content } = await compileMDX({
    source: body,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkBreaks],
      },
    },
  });

  return (
    <>
      <section className="bg-paper px-6 pb-12 pt-20 md:px-12 md:pb-[70px] md:pt-[90px]">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="inline-block text-[13px] font-semibold uppercase tracking-[0.1em] text-ink no-underline hover:text-accent"
            >
              &larr; Back to Work Samples
            </Link>
            <DownloadPdfButton slug={slug} title={meta.title} />
          </div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="inline-block bg-accent px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-paper">
              {meta.type}
            </span>
            <span className="text-[13px] uppercase tracking-[0.14em] text-ink">
              {meta.category}
            </span>
          </div>
          <h1 className="m-0 font-serif text-4xl font-medium italic leading-tight text-ink md:text-5xl">
            {meta.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink">
            {meta.description}
          </p>
        </div>
      </section>

      <article className="px-6 pb-20 pt-12 md:px-12 md:pb-[120px] md:pt-16">
        <div className="mx-auto max-w-[760px]">
          {content}

          {meta.externalUrl && (
            <a
              href={meta.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-12 inline-block bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.04em] text-paper no-underline transition-colors hover:bg-accent-strong"
            >
              Read the original &rarr;
            </a>
          )}
        </div>
      </article>
    </>
  );
}
