/** One item per line → list. */
export const toLines = (v?: string) => (v ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

/** "THE SOFT EDIT" → "The Soft Edit". Mixed-case text is returned unchanged. */
export function calmCase(v?: string): string {
  const s = (v ?? "").trim();
  if (!s || s !== s.toUpperCase()) return s;
  return s.toLowerCase().replace(/(^|[\s\-/&(])(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase());
}

/** Column span in a 12-column grid: rows alternate 7/5 and 5/7, and a lone last item fills its row. */
export function mosaicSpan(i: number, total: number): string {
  if (i === total - 1 && total % 2 === 1) return "lg:col-span-12";
  return i % 4 === 0 || i % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5";
}

/** Fired by the services list so the enquiry form can preselect what was tapped. */
export const SERVICE_EVENT = "pp:interior-service";
