"use client";

import { useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/utils/utils";

type PropertyType = { id: string; name: string };
type Location = { id: string; name: string };
type Collection = { id: string; name: string };

type FilterBarProps = {
  propertyTypes: PropertyType[];
  locations: Location[];
  collections: Collection[];
  selectedPropertyType: string;
  selectedBedrooms: number;
  selectedLocations: string[];
  selectedCollections: string[];
  onPropertyTypeChange: (id: string) => void;
  onBedroomsChange: (val: number) => void;
  onLocationsChange: (ids: string[]) => void;
  onCollectionsChange: (ids: string[]) => void;
  onClearFilters: () => void;
  className?: string;
};

const BEDROOM_OPTIONS = [
  { label: "Any", value: 1 },
  { label: "2+ BHK", value: 2 },
  { label: "3+ BHK", value: 3 },
  { label: "4+ BHK", value: 4 },
];

const REGION_IDS = new Set(["north-goa", "south-goa"]);

function FilterSection({
  title,
  activeCount = 0,
  defaultOpen = true,
  children,
}: {
  title: string;
  activeCount?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-neutral-200/80 py-4 first:border-t-0 first:pt-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left group cursor-pointer"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16323C] font-bricolage">
            {title}
          </span>
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center h-4 min-w-4 px-1.5 rounded-full bg-[#C07A5A] text-white text-[10px] font-bold font-bricolage">
              {activeCount}
            </span>
          )}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-neutral-400 group-hover:text-[#16323C] transition-transform duration-200",
            open ? "rotate-180" : "rotate-0"
          )}
        />
      </button>
      {open && <div className="mt-3.5">{children}</div>}
    </div>
  );
}

export default function FilterBar({
  propertyTypes,
  locations,
  collections,
  selectedPropertyType,
  selectedBedrooms,
  selectedLocations,
  selectedCollections,
  onPropertyTypeChange,
  onBedroomsChange,
  onLocationsChange,
  onCollectionsChange,
  onClearFilters,
  className,
}: FilterBarProps) {
  const isPropertyTypeActive =
    Boolean(selectedPropertyType) && selectedPropertyType !== "all-homes";

  const activeCount = [
    isPropertyTypeActive,
    selectedBedrooms > 1,
    selectedLocations.length > 0,
    selectedCollections.length > 0,
  ].filter(Boolean).length;

  const regionLocations = locations.filter((l) => REGION_IDS.has(l.id.toLowerCase()));
  const neighborhoodLocations = locations.filter((l) => !REGION_IDS.has(l.id.toLowerCase()));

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
    <div
      className={cn(
        "rounded-2xl border border-neutral-200/90 bg-[#FDFAF6]/75 p-5 shadow-[0_1px_3px_rgba(22,50,60,0.04)]",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-200/80">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#16323C]" strokeWidth={2} />
          <span className="font-semibold text-[15px] text-[#16323C] font-bricolage">
            Filters
          </span>
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-[#16323C] text-white text-[10px] font-bold font-bricolage">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#C07A5A] hover:text-[#9E3B09] transition-colors font-bricolage cursor-pointer"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Property Type */}
      <FilterSection title="Property Type" activeCount={isPropertyTypeActive ? 1 : 0}>
        <div className="flex flex-wrap gap-2">
          {propertyTypes.map((pt) => {
            const active =
              selectedPropertyType === pt.id ||
              (!selectedPropertyType && pt.id === "all-homes");
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => onPropertyTypeChange(pt.id === "all-homes" ? "" : pt.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-bricolage font-medium transition-all cursor-pointer",
                  active
                    ? "bg-[#16323C] text-white shadow-xs"
                    : "bg-white text-[#16323C]/80 border border-neutral-200 hover:border-[#16323C]/40"
                )}
              >
                {pt.name}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Bedrooms (BHK) */}
      <FilterSection title="Bedrooms" activeCount={selectedBedrooms > 1 ? 1 : 0}>
        <div className="grid grid-cols-4 gap-1.5">
          {BEDROOM_OPTIONS.map((opt) => {
            const active =
              opt.value === 1 ? selectedBedrooms <= 1 : selectedBedrooms === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onBedroomsChange(opt.value)}
                className={cn(
                  "py-1.5 px-2 rounded-lg text-xs font-bricolage font-medium text-center transition-all cursor-pointer",
                  active
                    ? "bg-[#16323C] text-white shadow-xs"
                    : "bg-white text-[#16323C]/80 border border-neutral-200 hover:border-[#16323C]/40"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Goa Locations */}
      {locations.length > 0 && (
        <FilterSection title="Goa Locations" activeCount={selectedLocations.length}>
          {regionLocations.length > 0 && (
            <div className="mb-3.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 font-bricolage mb-2">
                Region
              </p>
              <div className="flex flex-wrap gap-2">
                {regionLocations.map((loc) => {
                  const checked = selectedLocations.includes(loc.id);
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => toggleLocation(loc.id)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-bricolage font-medium transition-all cursor-pointer",
                        checked
                          ? "bg-[#16323C] text-white shadow-xs"
                          : "bg-white text-[#16323C]/80 border border-neutral-200 hover:border-[#16323C]/40"
                      )}
                    >
                      {loc.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {neighborhoodLocations.length > 0 && (
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 font-bricolage mb-2">
                Neighbourhoods
              </p>
              <div className="grid grid-cols-2 gap-x-2 gap-y-2">
                {neighborhoodLocations.map((loc) => {
                  const checked = selectedLocations.includes(loc.id);
                  return (
                    <label
                      key={loc.id}
                      className="flex items-center gap-2 cursor-pointer group min-w-0"
                    >
                      <span
                        className={cn(
                          "flex-shrink-0 w-[15px] h-[15px] rounded-[4px] border flex items-center justify-center transition-colors",
                          checked
                            ? "border-[#16323C] bg-[#16323C]"
                            : "border-neutral-300 bg-white group-hover:border-[#16323C]/60"
                        )}
                      >
                        {checked && (
                          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                            <path
                              d="M1 3.5L3.5 6L8 1"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleLocation(loc.id)}
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          "text-[12.5px] font-bricolage truncate",
                          checked ? "text-[#16323C] font-medium" : "text-neutral-600 group-hover:text-[#16323C]"
                        )}
                        title={loc.name}
                      >
                        {loc.name}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </FilterSection>
      )}

      {/* Collections */}
      {collections.length > 0 && (
        <FilterSection title="Collections" activeCount={selectedCollections.length}>
          <div className="space-y-2">
            {collections.map((col) => {
              const checked = selectedCollections.includes(col.id);
              return (
                <label
                  key={col.id}
                  className="flex items-center gap-2.5 cursor-pointer group"
                >
                  <span
                    className={cn(
                      "flex-shrink-0 w-[15px] h-[15px] rounded-[4px] border flex items-center justify-center transition-colors",
                      checked
                        ? "border-[#16323C] bg-[#16323C]"
                        : "border-neutral-300 bg-white group-hover:border-[#16323C]/60"
                    )}
                  >
                    {checked && (
                      <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                        <path
                          d="M1 3.5L3.5 6L8 1"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCollection(col.id)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      "text-[13px] font-bricolage",
                      checked ? "text-[#16323C] font-medium" : "text-neutral-600 group-hover:text-[#16323C]"
                    )}
                  >
                    {col.name}
                  </span>
                </label>
              );
            })}
          </div>
        </FilterSection>
      )}
    </div>
  );
}
