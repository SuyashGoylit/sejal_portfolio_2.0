import type { ComponentPropsWithoutRef } from "react";

/**
 * Maps markdown elements to the design's typography, tuned for reading on the
 * navy background. Passed to next-mdx-remote's compileMDX on the detail page.
 */
export const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h2
      className="mb-4 mt-12 font-serif text-3xl font-medium text-pink-light first:mt-0"
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mb-4 mt-12 font-serif text-3xl font-medium text-pink-light first:mt-0"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mb-3 mt-9 font-serif text-xl font-medium italic text-pink-light"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      className="my-5 max-w-[65ch] text-[16.5px] leading-relaxed text-pink-light/80"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 max-w-[65ch] border-l-2 border-pink py-1 pl-5 font-serif text-lg italic text-pink [&>p]:my-0 [&>p]:max-w-none [&>p]:text-pink"
      {...props}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-10 border-0 border-t border-pink/25" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-pink-light" {...props} />
  ),
  em: (props: ComponentPropsWithoutRef<"em">) => <em className="italic" {...props} />,
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="my-5 max-w-[65ch] list-disc space-y-2 pl-6 text-[16.5px] leading-relaxed text-pink-light/80 marker:text-pink"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-5 max-w-[65ch] list-decimal space-y-2 pl-6 text-[16.5px] leading-relaxed text-pink-light/80 marker:text-pink"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1 [&>ul]:mt-2 [&>ul]:mb-0" {...props} />
  ),
  a: ({ href = "#", ...props }: ComponentPropsWithoutRef<"a">) => {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className="text-pink underline underline-offset-4 transition-colors hover:text-pink-light"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      />
    );
  },
};
