"use client";

import { SlidersHorizontal, Check, X } from "lucide-react";
import { cn } from "@/utils/utils";

type PropertyType = { id: string; name: string };
type Location = { id: string; name: string };
type Collection = { id: string; name: string };

/** Bedroom choices shown as chips; the last one means that many or more. */
export const BHK_MAX = 5;
const BHK_OPTIONS = [1, 2, 3, 4, BHK_MAX];

type FilterBarProps = {
  propertyTypes: PropertyType[];
  locations: Location[];
  collections: Collection[];
  selectedPropertyType: string;
  /** Selected bedroom counts (BHK); 5 means 5 or more. */
  selectedBhk: number[];
  selectedLocations: string[];
  selectedCollections: string[];
  onPropertyTypeChange: (id: string) => void;
  onBhkChange: (vals: number[]) => void;
  onLocationsChange: (ids: string[]) => void;
  onCollectionsChange: (ids: string[]) => void;
  onClearFilters: () => void;
  /** When given (the mobile sheet), a close button shows in the header. */
  onClose?: () => void;
  className?: string;
};



export default function FilterBar({
  propertyTypes,
  locations,
  collections,
  selectedPropertyType,
  selectedBhk,
  selectedLocations,
  selectedCollections,
  onPropertyTypeChange,
  onBhkChange,
  onLocationsChange,
  onCollectionsChange,
  onClearFilters,
  onClose,
  className,
}: FilterBarProps) {
  const hasActive =
    (selectedPropertyType && selectedPropertyType !== "all-homes") ||
    selectedBhk.length > 0 ||
    selectedLocations.length > 0 ||
    selectedCollections.length > 0;

  function toggleLocation(id: string) {
    onLocationsChange(
      selectedLocations.includes(id)
        ? selectedLocations.filter((l) => l !== id)
        : [...selectedLocations, id]
    );
  }

  function toggleCollection(id: string) {
    onCollectionsChange(
      selectedCollections.includes(id)
        ? selectedCollections.filter((c) => c !== id)
        : [...selectedCollections, id]
    );
  }

  return (
    <div className={cn("flex min-h-0 flex-col rounded-[22px] border border-[var(--color-line)] bg-white font-sans overflow-hidden", className)}>
      <div className="flex shrink-0 items-center justify-between border-b border-[var(--color-line)] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-[18px] h-[18px] text-[var(--color-papaya)]" strokeWidth={1.6} />
          <span className="font-display text-[21px] text-[var(--color-ink)]">Filters</span>
        </div>
        <div className="flex items-center gap-3">
          {hasActive && (
            <button
              onClick={onClearFilters}
              className="pp-link !text-[11px] !text-[var(--color-papaya)] cursor-pointer"
            >
              Clear all
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-ink)] hover:bg-[var(--color-sand)] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>

      <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-6 pb-6 [scrollbar-width:thin] [scrollbar-color:var(--color-line)_transparent]">
      <Group label="Property type" first>
        <div className="flex flex-wrap gap-2">
          {propertyTypes.map((pt) => {
            const active = selectedPropertyType === pt.id || (!selectedPropertyType && pt.id === "all-homes");
            return (
              <Chip
                key={pt.id}
                active={active}
                role="radio"
                onClick={() => onPropertyTypeChange(pt.id === "all-homes" ? "" : pt.id)}
              >
                {pt.name}
              </Chip>
            );
          })}
        </div>
      </Group>

      <Group label="Bedrooms (BHK)">
        <div className="flex flex-wrap gap-2">
          <Chip role="checkbox" active={selectedBhk.length === 0} onClick={() => onBhkChange([])}>
            Any
          </Chip>
          {BHK_OPTIONS.map((n) => (
            <Chip
              key={n}
              role="checkbox"
              active={selectedBhk.includes(n)}
              onClick={() =>
                onBhkChange(
                  selectedBhk.includes(n)
                    ? selectedBhk.filter((b) => b !== n)
                    : [...selectedBhk, n].sort((a, b) => a - b)
                )
              }
            >
              {n === BHK_MAX ? `${n}+ BHK` : `${n} BHK`}
            </Chip>
          ))}
        </div>
      </Group>

      {locations.length > 0 && (
        <Group label="Goa locations">
          <div className="flex flex-wrap gap-2">
            {locations.map((loc) => (
              <Chip
                key={loc.id}
                active={selectedLocations.includes(loc.id)}
                role="checkbox"
                onClick={() => toggleLocation(loc.id)}
              >
                {loc.name}
              </Chip>
            ))}
          </div>
        </Group>
      )}

      {collections.length > 0 && (
        <Group label="Collections" last>
          <div className="flex flex-wrap gap-2">
            {collections.map((col) => (
              <Chip
                key={col.id}
                active={selectedCollections.includes(col.id)}
                role="checkbox"
                onClick={() => toggleCollection(col.id)}
              >
                {col.name}
              </Chip>
            ))}
          </div>
        </Group>
      )}
      </div>
    </div>
  );
}

function Group({ label, children, last, first }: { label: string; children: React.ReactNode; last?: boolean; first?: boolean }) {
  return (
    <div className={cn("py-5", !first && "border-t border-[var(--color-line)]", last && "pb-0")}>
      <p className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">{label}</p>
      {children}
    </div>
  );
}

function Chip({
  active,
  role,
  onClick,
  children,
}: {
  active: boolean;
  role: "radio" | "checkbox";
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] transition-all duration-300 cursor-pointer active:scale-95",
        active
          ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
          : "border-[var(--color-line)] text-[var(--color-ink-soft)] hover:border-[var(--color-ink)]/40 hover:text-[var(--color-ink)]"
      )}
    >
      {active && role === "checkbox" && <Check className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

