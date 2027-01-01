import { NextResponse } from "next/server";
import { getCmsSections } from "@/lib/cms/content";
import { getCmsPageConfig } from "@/lib/cms/config/pages";

/** Read-only, published site copy for client components (e.g. the footer). */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCmsPageConfig(slug)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const sections = await getCmsSections(slug);
  return NextResponse.json({ sections }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } });
}
