import { getCmsPublicContent } from "@/lib/cms/store";
import { getCmsPageConfig } from "@/lib/cms/config/pages";

export type CmsSection = Record<string, string>;
export type CmsSections = Record<string, CmsSection>;

/**
 * Every section of a CMS page, ready to render.
 * - Fields nobody has edited carry their default (the site's original text/image).
 * - An image or link left blank falls back to its default, so the page never shows a broken image.
 * - If the CMS can't be reached, the defaults are returned, so the page still renders.
 */
export async function getCmsSections(slug: string): Promise<CmsSections> {
  const config = getCmsPageConfig(slug);
  if (!config) return {};

  let stored: Record<string, Record<string, string>> = {};
  try {
    stored = (await getCmsPublicContent(slug)).sections ?? {};
  } catch (err) {
    console.error(`[cms] could not load "${slug}", using defaults`, err);
  }

  const out: CmsSections = {};
  for (const section of config.sections) {
    const values: CmsSection = {};
    for (const field of section.fields) {
      const def = field.defaultValue ?? "";
      const v = stored[section.key]?.[field.key];
      const value = typeof v === "string" ? v : def;
      values[field.key] = (field.type === "image" || field.type === "url" || field.type === "gallery") && !field.allowBlank && value.trim() === "" ? def : value;
    }
    out[section.key] = values;
  }
  return out;
}

/** Splits a "one item per line" field into its non-empty lines. */
export function cmsLines(value: string | undefined): string[] {
  return (value ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}
