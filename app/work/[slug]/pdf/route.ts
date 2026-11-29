import { getWorkSlugs } from "@/lib/work";
import { renderWorkPdf } from "@/lib/pdf/renderWorkPdf";

// Every sample's PDF is rendered once at build time and served as a static file.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const pdf = await renderWorkPdf(slug);
  if (!pdf) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="sejal-vijay-${slug}.pdf"`,
    },
  });
}
