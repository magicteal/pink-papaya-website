"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, ChevronDown, MapPin, Home as HomeIcon, Users, Check } from "lucide-react";
import { cn } from "@/utils/utils";

const LOCATIONS = [
  "All Locations",
  "North Goa",
  "South Goa",
  "Candolim",
  "Siolim",
  "Calangute",
  "Reis Magos",
  "Saipem",
  "Assagao",
  "Anjuna",
  "Vagator",
  "Morjim",
  "Benaulim",
];

const PROPERTY_TYPES = [
  { label: "All Homes", value: "all-homes" },
  { label: "Villas", value: "villas" },
  { label: "Apartments", value: "apartments" },
];

const GUEST_OPTIONS = ["Add guests", "1-2 Guests", "3-5 Guests", "6+ Guests"];

type DropdownKey = "location" | "type" | "guests";
const EASE = [0.22, 1, 0.36, 1] as const;

function Field({
  id,
  label,
  value,
  placeholder,
  icon: Icon,
  open,
  openUpward,
  onToggle,
  options,
  selected,
  onSelect,
  align = "left",
  className,
}: {
  id: DropdownKey;
  label: string;
  value: string;
  placeholder?: boolean;
  icon: typeof MapPin;
  open: boolean;
  openUpward: boolean;
  onToggle: () => void;
  options: string[];
  selected: string;
  onSelect: (v: string) => void;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <div className={cn("relative flex-1 min-w-0", className)}>
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`search-${id}`}
        className={cn(
          "w-full flex items-center gap-2.5 lg:gap-3 text-left rounded-2xl lg:rounded-full px-2.5 sm:px-4 lg:px-5 py-2 sm:py-3 lg:py-2.5 transition-colors duration-300 cursor-pointer",
          open ? "bg-[var(--color-sand)]" : "hover:bg-[var(--color-sand)]/70"
        )}
      >
        <span
          className={cn(
            "flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
            open ? "bg-[var(--color-papaya)] text-white" : "bg-[var(--color-blush)]/70 text-[var(--color-papaya)]"
          )}
        >
          <Icon className="w-4 h-4" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[var(--color-muted)]">
            {label}
          </span>
          <span
            className={cn(
              "mt-0.5 flex items-center justify-between gap-1.5 font-sans text-[14px] sm:text-[15px] font-medium",
              placeholder ? "text-[var(--color-ink-soft)]/80" : "text-[var(--color-ink)]"
            )}
          >
            <span className="truncate">{value}</span>
            <ChevronDown
              className={cn(
                "w-4 h-4 shrink-0 text-[var(--color-muted)] transition-transform duration-300",
                open && "rotate-180"
              )}
            />
          </span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`search-${id}`}
            role="listbox"
            initial={{ opacity: 0, y: openUpward ? 8 : -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUpward ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className={cn(
              "absolute z-50 w-full lg:w-60 max-h-72 overflow-y-auto rounded-2xl bg-white p-1.5 border border-[var(--color-line)] shadow-[0_24px_60px_-16px_rgba(22,50,60,0.35)] font-sans",
              align === "right" ? "right-0" : "left-0",
              openUpward ? "bottom-full mb-3 origin-bottom" : "top-full mt-3 origin-top"
            )}
          >
            {options.map((opt) => {
              const isSelected = selected === opt;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => onSelect(opt)}
                    className={cn(
                      "w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm text-left transition-colors cursor-pointer",
                      isSelected
                        ? "bg-[var(--color-sand)] text-[var(--color-papaya-deep)] font-semibold"
                        : "text-[var(--color-ink)] hover:bg-[var(--color-sand)]/70"
                    )}
                  >
                    <span className="truncate">{opt}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeroSearchBarContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const queryLoc = searchParams?.get("locs") || "";
  const queryType = searchParams?.get("type") || "";
  const queryGuests = searchParams?.get("guests") || "";

  const [location, setLocation] = useState(queryLoc || "All Locations");
  const [propertyType, setPropertyType] = useState(() => {
    if (!queryType || queryType === "all-homes") return "All Homes";
    if (queryType.toLowerCase().startsWith("villa")) return "Villas";
    if (queryType.toLowerCase().startsWith("apartment")) return "Apartments";
    return queryType;
  });
  const [guests, setGuests] = useState(queryGuests || "Add guests");

  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [openUpward, setOpenUpward] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync state if URL query params change (e.g. user navigated or cleared filters)
  useEffect(() => {
    if (queryLoc) setLocation(queryLoc);
    else setLocation("All Locations");

    if (queryType) {
      if (queryType.toLowerCase().startsWith("villa")) setPropertyType("Villas");
      else if (queryType.toLowerCase().startsWith("apartment")) setPropertyType("Apartments");
      else setPropertyType(queryType);
    } else {
      setPropertyType("All Homes");
    }

    if (queryGuests) setGuests(queryGuests);
    else setGuests("Add guests");
  }, [queryLoc, queryType, queryGuests]);

  // Open the menu upward when there isn't room below.
  useEffect(() => {
    if (openDropdown && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 300 && rect.top > 300);
    }
  }, [openDropdown]);

  // Close on outside click / Escape.
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSearch = () => {
    setOpenDropdown(null);
    const params = new URLSearchParams();

    if (location && location !== "All Locations") {
      params.set("locs", location);
    }

    if (propertyType && propertyType !== "All Homes") {
      const typeSlug = propertyType.toLowerCase().startsWith("villa")
        ? "villas"
        : propertyType.toLowerCase().startsWith("apartment")
        ? "apartments"
        : propertyType.toLowerCase();
      params.set("type", typeSlug);
    }

    if (guests && guests !== "Add guests") {
      params.set("guests", guests);
    }

    const queryString = params.toString();
    router.push(`/stays${queryString ? `?${queryString}` : ""}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.target as HTMLElement).getAttribute("role") !== "option") {
      handleSearch();
    }
  };

  const toggle = (k: DropdownKey) => setOpenDropdown(openDropdown === k ? null : k);

  return (
    <motion.div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.1, ease: EASE }}
      className="relative z-30 w-[calc(100%-20px)] sm:w-[80%] md:w-[70%] lg:w-[78%] max-w-[1040px] mx-auto shrink-0"
    >
      <div className="bg-white/95 backdrop-blur-md rounded-[22px] sm:rounded-[28px] lg:rounded-full p-1.5 sm:p-2 lg:p-2.5 border border-white shadow-[0_30px_80px_-24px_rgba(0,0,0,0.45),0_2px_6px_rgba(22,50,60,0.06)] text-left grid grid-cols-2 sm:flex sm:flex-col lg:flex-row lg:items-center gap-x-1 gap-y-0.5 sm:gap-1 lg:gap-0">
        <Field
          id="location"
          className="col-span-2"
          label="Location"
          icon={MapPin}
          value={location === "All Locations" ? "Where to?" : location}
          placeholder={location === "All Locations"}
          open={openDropdown === "location"}
          openUpward={openUpward}
          onToggle={() => toggle("location")}
          options={LOCATIONS}
          selected={location}
          onSelect={(v) => {
            setLocation(v);
            setOpenDropdown(null);
          }}
        />

        <div aria-hidden className="col-span-2 h-px lg:h-9 lg:w-px mx-3 sm:mx-4 lg:mx-1 bg-[var(--color-line)] shrink-0" />

        <Field
          id="type"
          label="Property type"
          icon={HomeIcon}
          value={propertyType}
          open={openDropdown === "type"}
          openUpward={openUpward}
          onToggle={() => toggle("type")}
          options={PROPERTY_TYPES.map((p) => p.label)}
          selected={propertyType}
          onSelect={(v) => {
            setPropertyType(v);
            setOpenDropdown(null);
          }}
        />

        <div aria-hidden className="hidden sm:block h-px lg:h-9 lg:w-px mx-4 lg:mx-1 bg-[var(--color-line)] shrink-0" />

        <Field
          id="guests"
          label="Guests"
          icon={Users}
          value={guests}
          placeholder={guests === "Add guests"}
          open={openDropdown === "guests"}
          openUpward={openUpward}
          onToggle={() => toggle("guests")}
          options={GUEST_OPTIONS}
          selected={guests}
          align="right"
          onSelect={(v) => {
            setGuests(v);
            setOpenDropdown(null);
          }}
        />

        <button
          type="button"
          onClick={handleSearch}
          aria-label="Search Stays"
          className="group col-span-2 mt-1 lg:mt-0 lg:ml-2 h-12 sm:h-14 lg:h-[60px] lg:px-7 shrink-0 rounded-full bg-[var(--color-papaya)] hover:bg-[var(--color-papaya-deep)] text-white flex items-center justify-center gap-2.5 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:shadow-[0_12px_28px_-8px_rgba(196,112,79,0.7)] active:scale-[0.97] cursor-pointer"
        >
          <Search className="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110" />
          <span>Search</span>
        </button>
      </div>
    </motion.div>
  );
}

export default function HeroSearchBar() {
  return (
    <Suspense
      fallback={
        <div className="relative z-30 w-full sm:w-[86%] md:w-[76%] lg:w-[84%] max-w-[1040px] mx-auto h-[188px] sm:h-20 bg-white/80 rounded-[24px] lg:rounded-full" />
      }
    >
      <HeroSearchBarContent />
    </Suspense>
  );
}
