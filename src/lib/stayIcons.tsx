import { Bath, BedDouble, DoorClosed, House, Ruler, Users } from "lucide-react";

/**
 * Stays store their spec line in loosely named fields — the bathroom count lives in
 * `area` ("3 Baths"), bedrooms in `bed` ("2 Beds" or "2 Bedrooms"). Pick the icon from
 * what the label actually says rather than which field it came from.
 */
export function specIconFor(label?: string) {
  const l = (label || "").toLowerCase();
  if (/\bbath|bathroom|washroom|toilet/.test(l)) return Bath;
  if (/\bbed\b|\bbeds\b/.test(l)) return BedDouble;
  if (/bedroom|\broom/.test(l)) return DoorClosed;
  if (/guest|people|adult|person|pax/.test(l)) return Users;
  if (/sq\.?\s?ft|sqft|sq\.?\s?m|m²|acre/.test(l)) return Ruler;
  return House;
}

export function SpecIcon({ label, className = "w-4 h-4" }: { label?: string; className?: string }) {
  const Icon = specIconFor(label);
  return <Icon className={className} strokeWidth={1.6} aria-hidden />;
}
