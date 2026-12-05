export type SortableStay = {
  id: string;
  title: string;
  bed?: string;
  guests?: string;
  area?: string;
  pricePerNight?: string;
  propertyType?: string;
  category?: string;
};

export type StayCategoryKey = "villas" | "4-bhk" | "3-bhk" | "2-bhk" | "1-bhk";

export const STAY_CATEGORY_ORDER: { key: StayCategoryKey; label: string }[] = [
  { key: "villas", label: "Villas" },
  { key: "4-bhk", label: "4 BHK" },
  { key: "3-bhk", label: "3 BHK" },
  { key: "2-bhk", label: "2 BHK" },
  { key: "1-bhk", label: "1 BHK" },
];

export function parseBedCount(bed?: string): number {
  if (!bed) return 1;
  const m = bed.match(/\d+/);
  return m ? parseInt(m[0], 10) : 1;
}

export function parseGuestCount(guests?: string): number {
  if (!guests) return 1;
  const parts = guests.match(/\d+/g);
  return parts ? parts.reduce((sum, n) => sum + parseInt(n, 10), 0) : 1;
}

export function parseNumericPrice(pricePerNight?: string): number {
  if (!pricePerNight || /request/i.test(pricePerNight)) return 0;
  const m = pricePerNight.match(/[\d,]+(?:\.\d+)?/);
  if (!m) return 0;
  const val = parseFloat(m[0].replace(/,/g, ""));
  return Number.isNaN(val) ? 0 : val;
}

export function parseAreaSqFt(area?: string): number {
  if (!area) return 0;
  const m = area.match(/[\d,]+(?:\.\d+)?/);
  if (!m) return 0;
  const val = parseFloat(m[0].replace(/,/g, ""));
  return Number.isNaN(val) ? 0 : val;
}

export function isVillaStay(stay: Pick<SortableStay, "propertyType" | "category">): boolean {
  const pt = (stay.propertyType || "").toLowerCase();
  const cat = (stay.category || "").toLowerCase();
  return pt.includes("villa") || cat === "villas" || cat === "luxury-villas";
}

export function getStayCategoryKey(stay: SortableStay): StayCategoryKey {
  if (isVillaStay(stay)) return "villas";
  const beds = parseBedCount(stay.bed);
  if (beds >= 4) return "4-bhk";
  if (beds === 3) return "3-bhk";
  if (beds === 2) return "2-bhk";
  return "1-bhk";
}

function getCategoryRank(key: StayCategoryKey): number {
  const idx = STAY_CATEGORY_ORDER.findIndex((c) => c.key === key);
  return idx === -1 ? STAY_CATEGORY_ORDER.length : idx;
}

/**
 * Sorts stays from high to low:
 * 1. Category tier (Villas -> 4 BHK -> 3 BHK -> 2 BHK -> 1 BHK)
 * 2. Bedroom count descending
 * 3. Numeric price descending (explicit price before "On Request")
 * 4. Guest capacity descending
 * 5. Area descending
 * 6. Title ascending (deterministic tie-breaker)
 */
export function compareStaysHighToLow(a: SortableStay, b: SortableStay): number {
  const rankDiff = getCategoryRank(getStayCategoryKey(a)) - getCategoryRank(getStayCategoryKey(b));
  if (rankDiff !== 0) return rankDiff;

  const bedDiff = parseBedCount(b.bed) - parseBedCount(a.bed);
  if (bedDiff !== 0) return bedDiff;

  const priceDiff = parseNumericPrice(b.pricePerNight) - parseNumericPrice(a.pricePerNight);
  if (priceDiff !== 0) return priceDiff;

  const guestDiff = parseGuestCount(b.guests) - parseGuestCount(a.guests);
  if (guestDiff !== 0) return guestDiff;

  const areaDiff = parseAreaSqFt(b.area) - parseAreaSqFt(a.area);
  if (areaDiff !== 0) return areaDiff;

  return (a.title || "").localeCompare(b.title || "");
}

/**
 * Groups stays into ordered categories (Villas, 4 BHK, 3 BHK, 2 BHK, 1 BHK),
 * with stays inside each category sorted from high to low.
 */
export function groupStaysByCategory<T extends SortableStay>(
  stays: T[]
): { key: StayCategoryKey; label: string; stays: T[] }[] {
  const buckets = new Map<StayCategoryKey, T[]>();
  for (const stay of stays) {
    const key = getStayCategoryKey(stay);
    const list = buckets.get(key) ?? [];
    list.push(stay);
    buckets.set(key, list);
  }

  return STAY_CATEGORY_ORDER.map(({ key, label }) => ({
    key,
    label,
    stays: (buckets.get(key) ?? []).slice().sort(compareStaysHighToLow),
  })).filter((group) => group.stays.length > 0);
}
