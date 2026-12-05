"use client";

import { useMemo, useCallback, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import StayCard from "./StayCard";
import FilterBar from "./FilterBar";
import {
  groupStaysByCategory,
  parseBedCount,
  type StayCategoryKey,
} from "@/utils/staySorting";

type Stay = {
  id: string;
  title: string;
  imageUrl: string;
  area: string;
  bed: string;
  guests: string;
  category?: string;
  categories?: string[];
  propertyType?: string;
  description?: string;
  pricePerNight?: string;
  images?: string[];
  amenities?: string[];
  location?: string;
};

type Location = { id: string; name: string; stayIds: string[] };
type PropertyType = { id: string; name: string };
type Collection = { id: string; name: string };

type Props = {
  stays: Stay[];
  locations: Location[];
  propertyTypes: PropertyType[];
  collections: Collection[];
};

function parseBedrooms(bed: string): number {
  const m = bed.match(/\d+/);
  return m ? parseInt(m[0], 10) : 1;
}

export default function StaysGridWithFilters({ stays, locations, propertyTypes, collections }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeCategoryTab, setActiveCategoryTab] = useState<"all" | StayCategoryKey>("all");

  const selectedPropertyType = searchParams.get("type") || "";
  const selectedBedrooms = parseInt(searchParams.get("bedrooms") || "1", 10);
  const locsParam = searchParams.get("locs") || "";
  const colsParam = searchParams.get("cols") || "";
  const guestsParam = searchParams.get("guests") || "";

  const selectedLocations = useMemo(
    () => (locsParam ? locsParam.split(",").map((s) => s.trim()).filter(Boolean) : []),
    [locsParam]
  );
  const selectedCollections = useMemo(
    () => (colsParam ? colsParam.split(",").map((s) => s.trim()).filter(Boolean) : []),
    [colsParam]
  );

  const updateParam = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [k, v] of Object.entries(updates)) {
        if (v) params.set(k, v);
        else params.delete(k);
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const handlePropertyType = (id: string) => {
    updateParam({ type: id });
    setMobileFiltersOpen(false);
  };

  const handleBedrooms = (val: number) => {
    updateParam({ bedrooms: val > 1 ? String(val) : "" });
  };

  const handleLocations = (ids: string[]) => {
    updateParam({ locs: ids.join(",") });
  };

  const handleCollections = (ids: string[]) => {
    updateParam({ cols: ids.join(",") });
  };

  const handleClearFilters = () => {
    setActiveCategoryTab("all");
    router.push(pathname, { scroll: false });
    setMobileFiltersOpen(false);
  };

  const filteredStays = useMemo(() => {
    // Guard against malformed records (missing id): they can't produce a valid
    // detail link or a unique React key, so they must not be rendered.
    let filtered = stays.filter((s) => s.id);

    // 1. Property Type filter
    if (
      selectedPropertyType &&
      selectedPropertyType !== "all-homes" &&
      selectedPropertyType.toLowerCase() !== "all homes"
    ) {
      const pNorm = selectedPropertyType.toLowerCase().replace(/s$/, "");
      filtered = filtered.filter((s) => {
        const sType = (s.propertyType || "").toLowerCase().replace(/s$/, "");
        const sCat = (s.category || "").toLowerCase();
        return sType === pNorm || sType.includes(pNorm) || sCat.includes(pNorm);
      });
    }

    // 2. Number of Bedrooms filter
    if (selectedBedrooms > 1) {
      filtered = filtered.filter((s) => parseBedCount(s.bed) >= selectedBedrooms);
    }

    // 3. Guests filter
    if (guestsParam && guestsParam !== "Add guests" && guestsParam !== "all") {
      let minGuests = 1;
      if (guestsParam.includes("6+")) minGuests = 6;
      else if (guestsParam.includes("3-5")) minGuests = 3;
      else if (guestsParam.includes("1-2")) minGuests = 1;
      else {
        const m = guestsParam.match(/\d+/);
        if (m) minGuests = parseInt(m[0], 10);
      }

      filtered = filtered.filter((s) => {
        const parts = (s.guests || "").match(/\d+/g);
        const stayCapacity = parts ? parts.reduce((sum, n) => sum + parseInt(n, 10), 0) : 1;
        return stayCapacity >= minGuests;
      });
    }

    // 4. Location filter (matches location IDs and location names flexibly)
    if (selectedLocations.length > 0) {
      filtered = filtered.filter((s) => {
        return selectedLocations.some((locQuery) => {
          const lq = locQuery.trim().toLowerCase();
          if (!lq || lq === "all" || lq === "all locations") return true;

          // 4a. Check locations store by id or name
          const loc = locations.find(
            (l) => l.id.toLowerCase() === lq || l.name.toLowerCase() === lq
          );
          if (loc && loc.stayIds && loc.stayIds.includes(s.id)) return true;

          // 4b. String matching on stay's location/area/description/title
          const sLoc = (s.location || "").toLowerCase();
          const cleanQuery = lq.replace(/-/g, " ");

          if (sLoc.includes(lq) || sLoc.includes(cleanQuery)) return true;

          // Regional North Goa / South Goa handling
          if (
            cleanQuery.includes("north") &&
            (sLoc.includes("north") || (!sLoc.includes("south") && !sLoc.includes("delhi")))
          ) {
            return true;
          }
          if (cleanQuery.includes("south") && sLoc.includes("south")) {
            return true;
          }

          const sArea = (s.area || "").toLowerCase();
          const sTitle = (s.title || "").toLowerCase();
          if (sArea.includes(cleanQuery) || sTitle.includes(cleanQuery)) return true;

          return false;
        });
      });
    }

    // 5. Collection filter
    if (selectedCollections.length > 0) {
      filtered = filtered.filter((s) => {
        const cats = s.categories?.length ? s.categories : s.category ? [s.category] : [];
        return cats.some((c) => selectedCollections.includes(c));
      });
    }

    return filtered;
  }, [
    stays,
    selectedPropertyType,
    selectedBedrooms,
    guestsParam,
    selectedLocations,
    selectedCollections,
    locations,
  ]);

  const groupedCategories = useMemo(
    () => groupStaysByCategory(filteredStays),
    [filteredStays]
  );

  const visibleGroups = useMemo(() => {
    if (activeCategoryTab === "all") return groupedCategories;
    const match = groupedCategories.filter((g) => g.key === activeCategoryTab);
    return match.length > 0 ? match : groupedCategories;
  }, [groupedCategories, activeCategoryTab]);

  const activeFilterCount = [
    selectedPropertyType &&
      selectedPropertyType !== "all-homes" &&
      selectedPropertyType.toLowerCase() !== "all homes",
    selectedBedrooms > 1,
    guestsParam && guestsParam !== "Add guests" && guestsParam !== "all",
    selectedLocations.length > 0 &&
      !selectedLocations.some((l) => l.toLowerCase() === "all locations"),
    selectedCollections.length > 0,
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col lg:flex-row gap-8 xl:gap-10 items-start">
      {/* Mobile filter toggle */}
      <div className="lg:hidden w-full flex items-center justify-between">
        <button
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-200 text-sm font-medium text-neutral-700 hover:border-[#16323C]/40 hover:text-[#16323C] transition-all duration-200 active:scale-[0.97]"
        >
          {mobileFiltersOpen ? <X size={15} /> : <SlidersHorizontal size={15} />}
          {mobileFiltersOpen ? "Close Filters" : "Filters"}
          {activeFilterCount > 0 && (
            <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#16323C] text-white text-[9px] font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
        <p className="text-sm text-neutral-500">
          {filteredStays.length} {filteredStays.length === 1 ? "stay" : "stays"}
        </p>
      </div>

      <aside className={`w-full lg:w-[270px] xl:w-[290px] shrink-0 ${mobileFiltersOpen ? "block" : "hidden"} lg:block`}>
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
          <FilterBar
            propertyTypes={propertyTypes}
            locations={locations}
            collections={collections}
            selectedPropertyType={selectedPropertyType}
            selectedBedrooms={selectedBedrooms}
            selectedLocations={selectedLocations}
            selectedCollections={selectedCollections}
            onPropertyTypeChange={handlePropertyType}
            onBedroomsChange={handleBedrooms}
            onLocationsChange={handleLocations}
            onCollectionsChange={handleCollections}
            onClearFilters={handleClearFilters}
          />
        </div>
      </aside>

      <div className="flex-1 min-w-0 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="hidden lg:block font-bricolage text-[11px] font-semibold text-[#C07A5A] uppercase tracking-[0.18em]">
            Showing {filteredStays.length} {filteredStays.length === 1 ? "stay" : "stays"} · High to Low
          </div>

          {groupedCategories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategoryTab("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bricolage font-medium transition-colors cursor-pointer ${
                  activeCategoryTab === "all"
                    ? "bg-[#16323C] text-white"
                    : "bg-[#FDFAF6] text-[#16323C]/80 border border-neutral-200 hover:border-[#16323C]/40"
                }`}
              >
                All ({filteredStays.length})
              </button>
              {groupedCategories.map((group) => {
                const isSelected = activeCategoryTab === group.key;
                return (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => setActiveCategoryTab(group.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bricolage font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#16323C] text-white"
                        : "bg-[#FDFAF6] text-[#16323C]/80 border border-neutral-200 hover:border-[#16323C]/40"
                    }`}
                  >
                    {group.label} ({group.stays.length})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {visibleGroups.length > 0 ? (
          <div className="space-y-12">
            {visibleGroups.map((group) => (
              <section key={group.key} aria-labelledby={`stay-category-${group.key}`}>
                <div className="flex items-baseline justify-between border-b border-neutral-200 pb-3 mb-6">
                  <div className="flex items-baseline gap-3">
                    <h2
                      id={`stay-category-${group.key}`}
                      className="font-playfair italic font-normal text-2xl sm:text-[28px] text-[#16323C] tracking-tight"
                    >
                      {group.label}
                    </h2>
                    <span className="font-bricolage text-xs font-medium text-[#C07A5A] uppercase tracking-[0.14em]">
                      {group.stays.length} {group.stays.length === 1 ? "stay" : "stays"}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-7">
                  {group.stays.map((s) => (
                    <StayCard
                      key={s.id}
                      title={s.title}
                      imageUrl={s.imageUrl}
                      images={s.images}
                      area={s.area}
                      bed={s.bed}
                      guests={s.guests}
                      href={`/stays/${s.id}`}
                      pricePerNight={s.pricePerNight}
                      location={s.location}
                      amenities={s.amenities}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-200 py-20 text-center">
            <div className="max-w-xs mx-auto">
              <p className="text-xl font-playfair italic font-normal text-[#16323C] mb-2">No stays match your criteria</p>
              <p className="text-sm font-bricolage text-[#16323C]/70 mb-6 leading-relaxed">Try adjusting your filters to find your perfect stay.</p>
              <button
                onClick={handleClearFilters}
                className="px-7 py-2.5 bg-[#16323C] text-white rounded-full font-bricolage text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#C07A5A] transition-colors cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
