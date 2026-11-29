import { renderToBuffer } from "@react-pdf/renderer";
import type { Root } from "mdast";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { getWorkBySlug } from "@/lib/work";
import WorkPdf from "./WorkPdf";

/**
 * Renders a work sample to a PDF, parsing its MDX body with the same remark
 * plugins the detail page uses. Returns null for an unknown slug.
 */
export async function renderWorkPdf(slug: string): Promise<Buffer | null> {
  const work = getWorkBySlug(slug);
  if (!work) return null;

  const processor = unified().use(remarkParse).use(remarkGfm).use(remarkBreaks);
  // runSync applies the transforms (remark-breaks) that parse() alone skips.
  const tree = processor.runSync(processor.parse(work.body)) as Root;

  return renderToBuffer(<WorkPdf meta={work.meta} tree={tree} />);
}
