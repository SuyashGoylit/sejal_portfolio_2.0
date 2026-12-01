import type { ComponentPropsWithoutRef } from "react";

/**
 * Maps markdown elements to the design's typography, tuned for reading on the
 * paper background. Passed to next-mdx-remote's compileMDX on the detail page.
 */
export const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h2
      className="mb-4 mt-12 font-serif text-3xl font-medium text-ink first:mt-0"
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mb-4 mt-12 font-serif text-3xl font-medium text-ink first:mt-0"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mb-3 mt-9 font-serif text-xl font-medium italic text-ink"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      className="my-5 break-words text-left text-[16.5px] md:text-justify leading-relaxed text-ink/80"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 border-l-2 border-accent py-1 pl-5 font-serif text-lg italic text-accent [&>p]:my-0 [&>p]:text-accent"
      {...props}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-10 border-0 border-t border-accent/25" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-ink" {...props} />
  ),
  em: (props: ComponentPropsWithoutRef<"em">) => <em className="italic" {...props} />,
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="my-5 list-disc space-y-2 pl-6 text-[16.5px] leading-relaxed text-ink/80 marker:text-accent"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-5 list-decimal space-y-2 pl-6 text-[16.5px] leading-relaxed text-ink/80 marker:text-accent"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1 text-left md:text-justify [&>ul]:mt-2 [&>ul]:mb-0" {...props} />
  ),
  a: ({ href = "#", ...props }: ComponentPropsWithoutRef<"a">) => {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className="break-words text-accent underline underline-offset-4 transition-colors hover:text-ink"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      />
    );
  },
};
