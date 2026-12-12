"use client";

import { useMemo, useCallback, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, SearchX } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
import StayCard from "./StayCard";
import FilterBar, { BHK_MAX } from "./FilterBar";

type Stay = {
  id: string;
  title: string;
  imageUrl: string;
  area: string;
  bed: string;
  guests: string;
  category?: string;
  categories?: string[];
  /** Older records name their collections here (e.g. "Walk to the Beach"). */
  collections?: string[];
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
  const m = (bed || "").match(/\d+/);
  return m ? parseInt(m[0], 10) : 1;
}

const norm = (v: string) => v.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();

/** Older collection names that no longer match a collection title exactly. */
const COLLECTION_ALIASES: Record<string, string> = {
  "romantic luxury escapes": "romantic-jacuzzi-escapes",
  "luxury villas": "luxury-villas",
  "luxury homes": "luxury-villas",
};

/** Collection ids a stay belongs to, from its ids and its older collection names. */
function stayCollectionIds(s: Stay, collections: Collection[]): string[] {
  const ids = new Set<string>(s.categories?.length ? s.categories : s.category ? [s.category] : []);
  for (const name of s.collections ?? []) {
    const n = norm(name);
    const match = collections.find((c) => norm(c.name) === n || norm(c.id) === n);
    const id = match?.id || COLLECTION_ALIASES[n];
    if (id) ids.add(id);
  }
  // Every villa belongs in Luxury Villas, even when nobody tagged it.
  if (/villa/i.test(s.propertyType || "")) ids.add("luxury-villas");
  return [...ids];
}

export default function StaysGridWithFilters({ stays, locations, propertyTypes, collections }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  // Show the list in pages so phones don't face one endless column.
  const PAGE = 12;
  const [visibleCount, setVisibleCount] = useState(PAGE);

  const selectedPropertyType = searchParams.get("type") || "";
  // Older links use ?bedrooms=N (N or more); the filter now uses ?bhk=1,2 (5 = 5 or more).
  const minBedrooms = parseInt(searchParams.get("bedrooms") || "1", 10);
  const bhkParam = searchParams.get("bhk") || "";
  const selectedBhk = useMemo(
    () =>
      bhkParam
        .split(",")
        .map((v) => parseInt(v, 10))
        .filter((n) => n >= 1 && n <= BHK_MAX),
    [bhkParam]
  );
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
      // Filtering happens in the browser, so update the URL in place: no server round trip,
      // and a tap shows its result at once (useSearchParams follows replaceState).
      const qs = params.toString();
      window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
    },
    [searchParams, pathname]
  );

  const handlePropertyType = (id: string) => {
    updateParam({ type: id });
  };

  const handleBhk = (vals: number[]) => {
    updateParam({ bhk: vals.join(","), bedrooms: "" });
  };

  const handleLocations = (ids: string[]) => {
    updateParam({ locs: ids.join(",") });
  };

  const handleCollections = (ids: string[]) => {
    updateParam({ cols: ids.join(",") });
  };

  const handleClearFilters = () => {
    window.history.replaceState(null, "", pathname);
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
    if (selectedBhk.length > 0) {
      filtered = filtered.filter((s) => {
        const n = parseBedrooms(s.bed);
        return selectedBhk.some((b) => (b === BHK_MAX ? n >= BHK_MAX : n === b));
      });
    } else if (minBedrooms > 1) {
      filtered = filtered.filter((s) => parseBedrooms(s.bed) >= minBedrooms);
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
      filtered = filtered.filter((s) =>
        stayCollectionIds(s, collections).some((c) => selectedCollections.includes(c))
      );
    }

    return filtered;
  }, [
    stays,
    selectedPropertyType,
    selectedBhk,
    minBedrooms,
    guestsParam,
    selectedLocations,
    selectedCollections,
    locations,
    collections,
  ]);

  const activeFilterCount = [
    selectedPropertyType &&
      selectedPropertyType !== "all-homes" &&
      selectedPropertyType.toLowerCase() !== "all homes",
    selectedBhk.length > 0 || minBedrooms > 1,
    guestsParam && guestsParam !== "Add guests" && guestsParam !== "all",
    selectedLocations.length > 0 &&
      !selectedLocations.some((l) => l.toLowerCase() === "all locations"),
    selectedCollections.length > 0,
  ].filter(Boolean).length;

  // While the mobile filter sheet is open: lock the page behind it, hide the floating
  // WhatsApp button (it keys off data-pp-sheet) and let Escape close it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const html = document.documentElement;
    const prevHtml = html.style.overflow;
    const prevBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    html.setAttribute("data-pp-sheet", "");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileFiltersOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      html.removeAttribute("data-pp-sheet");
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileFiltersOpen]);

  // New filters → start again from the first page.
  const filterKey = searchParams.toString();
  useEffect(() => {
    setVisibleCount(PAGE);
  }, [filterKey]);

  const renderFilterPanel = (onClose?: () => void, className = "w-full") => (
    <FilterBar
      propertyTypes={propertyTypes}
      locations={locations}
      collections={collections}
      selectedPropertyType={selectedPropertyType}
      selectedBhk={selectedBhk}
      selectedLocations={selectedLocations}
      selectedCollections={selectedCollections}
      onPropertyTypeChange={handlePropertyType}
      onBhkChange={handleBhk}
      onLocationsChange={handleLocations}
      onCollectionsChange={handleCollections}
      onClearFilters={handleClearFilters}
      onClose={onClose}
      className={className}
    />
  );

  return (
    <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start">
      {/* Mobile / tablet bar */}
      <div className="lg:hidden w-full flex items-center justify-between gap-4">
        <p className="font-display text-[22px] text-[var(--color-ink)]">
          {filteredStays.length} <em className="text-[var(--color-papaya)]">{filteredStays.length === 1 ? "stay" : "stays"}</em>
        </p>
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="pp-btn pp-btn--ghost !min-h-[44px] !px-5"
        >
          <SlidersHorizontal size={15} />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-papaya)] text-white text-[10px] font-bold tracking-normal">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile filter sheet: rendered on <body> so nothing on the page can trap it */}
      {mounted && createPortal(
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div className="lg:hidden fixed inset-0 z-[100]" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
            <motion.button
              type="button"
              aria-label="Close filters"
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-[rgba(14,35,43,0.45)] backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[28px] bg-[var(--color-sand)] px-3 pt-3 pb-[max(16px,env(safe-area-inset-bottom))]"
            >
              <div className="mx-auto mb-3 h-1.5 w-12 shrink-0 rounded-full bg-[var(--color-line)]" />
              {renderFilterPanel(() => setMobileFiltersOpen(false), "w-full flex-1 min-h-0")}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="pp-btn pp-btn--primary w-full mt-3 shrink-0"
              >
                Show {filteredStays.length} {filteredStays.length === 1 ? "stay" : "stays"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}

      <aside className="hidden lg:flex w-[270px] xl:w-[290px] shrink-0 self-start sticky top-[var(--pp-sticky-top,6.5rem)] max-h-[calc(100dvh-var(--pp-sticky-top,6.5rem)-1.5rem)] transition-[top,max-height] duration-300 ease-in-out">{renderFilterPanel()}</aside>

      <div className="flex-1 min-w-0 w-full">
        <div className="hidden lg:flex items-end justify-between mb-8">
          <p className="font-display text-[28px] text-[var(--color-ink)] leading-none">
            {filteredStays.length}{" "}
            <em className="text-[var(--color-papaya)]">{filteredStays.length === 1 ? "stay" : "stays"}</em>
            <span className="font-sans text-[14px] text-[var(--color-muted)] ml-3">across Goa</span>
          </p>
          {activeFilterCount > 0 && (
            <button onClick={handleClearFilters} className="pp-link cursor-pointer">
              Clear filters <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <motion.div layout className="grid grid-cols-2 xl:grid-cols-3 gap-x-3 gap-y-4 sm:gap-5 xl:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredStays.length > 0 ? (
              filteredStays.slice(0, visibleCount).map((s, i) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.7, delay: Math.min(i % PAGE, 8) * 0.06, ease: EASE }}
                  className="h-full"
                >
                  <StayCard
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
                    className="h-full"
                  />
                </motion.div>
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="col-span-full rounded-[24px] border border-dashed border-[var(--color-line)] bg-[var(--color-sand)]/60 py-20 px-6 text-center"
              >
                <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[var(--color-papaya)]">
                  <SearchX className="w-6 h-6" strokeWidth={1.6} />
                </span>
                <p className="font-display text-[26px] text-[var(--color-ink)] mb-2">
                  No stays match your <em className="text-[var(--color-papaya)]">criteria</em>
                </p>
                <p className="pp-lead !text-[15px] mb-7 max-w-sm mx-auto">
                  Try adjusting your filters to find your perfect stay.
                </p>
                <button onClick={handleClearFilters} className="pp-btn pp-btn--dark">
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {filteredStays.length > visibleCount && (
          <div className="mt-10 sm:mt-14 flex flex-col items-center gap-3">
            <p className="font-sans text-[13px] text-[var(--color-muted)]">
              Showing {Math.min(visibleCount, filteredStays.length)} of {filteredStays.length} stays
            </p>
            <button
              type="button"
              onClick={() => setVisibleCount((n) => n + PAGE)}
              className="pp-btn pp-btn--dark"
            >
              Show more stays
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
