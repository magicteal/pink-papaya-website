import React from "react";
import {
  Waves,
  Wifi,
  AirVent,
  Tv,
  Coffee,
  Bed,
  BedDouble,
  ShowerHead,
  Bath,
  CookingPot,
  Utensils,
  UtensilsCrossed,
  Car,
  Trees,
  Mountain,
  Umbrella,
  Dog,
  Dumbbell,
  Sparkles,
  ShieldCheck,
  Bell,
  Wine,
  Refrigerator,
  Flame,
  Zap,
  CigaretteOff,
  Sofa,
  Fan,
  Gamepad2,
  Droplets,
  KeyRound,
  Lock,
  ChefHat,
  Home,
  Check,
  Sun,
  Microwave,
  Laptop,
  Flower2,
  HelpCircle,
  BookOpen,
  BriefcaseMedical,
  FireExtinguisher,
  Luggage,
  CalendarDays,
  Blinds,
  Armchair,
  Speaker,
  Cable,
  Baby,
  Cctv,
  DoorOpen,
  BugOff,
  SprayCan,
  UserCheck,
  Thermometer,
  ThermometerSun,
  Sprout,
  PackageCheck,
  Grid2x2,
  WashingMachine,
  Dices,
} from "lucide-react";

type IconProps = { className?: string; size?: number | string };

/**
 * Custom Lucide-matched 24x24 stroke icons for literal amenities
 * not included in lucide-react.
 */
function HangerIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 7a2 2 0 1 0-2-2c0 1.1.9 2 2 2Z" />
      <path d="M12 7v2" />
      <path d="M12 9 3.6 14.6A1.5 1.5 0 0 0 4.5 17.5h15a1.5 1.5 0 0 0 .9-2.9L12 9Z" />
    </svg>
  );
}

function IronIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 6h8a3 3 0 0 1 3 3v7H3v-1a5 5 0 0 1 5-5h12" />
      <path d="M7 19h12" />
    </svg>
  );
}

function HairdryerIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 10a4 4 0 0 1 4-4h9l3 2v4l-3 2H7a4 4 0 0 1-4-4Z" />
      <path d="m11 14 1.5 7h3l-1-7" />
      <path d="M21 8v4" />
    </svg>
  );
}

function ToasterIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="8" width="16" height="11" rx="2" />
      <path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
      <path d="M20 12h2" />
      <path d="M8 19v2" />
      <path d="M16 19v2" />
    </svg>
  );
}

function BlenderIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 4h10l-1.5 11h-7L7 4Z" />
      <path d="M9 2h6" />
      <path d="M17 6h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2.5" />
      <rect x="7" y="15" width="10" height="6" rx="1.5" />
      <path d="M12 18h.01" />
    </svg>
  );
}

function KettleIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 6h7l2 12H6L8 6Z" />
      <path d="M15 8h3a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1.5" />
      <path d="M7.5 9 4 8l2 3" />
      <path d="M5 20h14" />
      <path d="M10 4h3" />
    </svg>
  );
}

function WardrobeIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M12 3v18" />
      <path d="M9.5 11v2" />
      <path d="M14.5 11v2" />
    </svg>
  );
}

function ToiletriesIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 3h4" />
      <path d="M12 3v3" />
      <rect x="7" y="6" width="10" height="15" rx="2" />
      <path d="M7 11h10" />
    </svg>
  );
}

function DryingRackIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 20 9 5h6l5 15" />
      <path d="M7.5 10h9" />
      <path d="M6.2 14h11.6" />
      <path d="M5 18h14" />
    </svg>
  );
}

function ElevatorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="m9 10 3-3 3 3" />
      <path d="m15 14-3 3-3-3" />
    </svg>
  );
}

function BalconyIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 13V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8" />
      <path d="M12 3v10" />
      <path d="M3 13h18" />
      <path d="M4 13v7h16v-7" />
      <path d="M8 13v7" />
      <path d="M12 13v7" />
      <path d="M16 13v7" />
    </svg>
  );
}

function KitchenIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="5" rx="1" />
      <path d="M9 3v5" />
      <path d="M15 3v5" />
      <path d="M3 12h18" />
      <rect x="3" y="12" width="18" height="9" rx="1" />
      <path d="M11 12v9" />
      <rect x="14" y="15" width="4" height="3" rx="0.5" />
    </svg>
  );
}

export type AmenityCategory =
  | "Essentials"
  | "Climate & Comfort"
  | "Food & Dining"
  | "Outdoors & Views"
  | "Wellness & Leisure"
  | "Services & Safety";

export interface AmenityIconItem {
  id: string;
  name: string;
  category: AmenityCategory;
  component: React.ComponentType<IconProps>;
  tags: string[];
}

export const AMENITY_ICONS: AmenityIconItem[] = [
  // Essentials
  { id: "Wifi", name: "High-Speed Wi-Fi", category: "Essentials", component: Wifi, tags: ["wifi", "wi-fi", "internet", "wireless", "broadband", "network"] },
  { id: "Cable", name: "Ethernet Connection", category: "Essentials", component: Cable, tags: ["ethernet", "lan", "wired internet"] },
  { id: "Bed", name: "Bed / Linen", category: "Essentials", component: Bed, tags: ["bed linen", "king bed", "queen bed", "bed", "mattress", "bedroom"] },
  { id: "BedDouble", name: "Extra Pillows & Blankets", category: "Essentials", component: BedDouble, tags: ["pillows", "blankets", "extra pillows"] },
  { id: "Hanger", name: "Hangers", category: "Essentials", component: HangerIcon, tags: ["hanger", "hangers", "coat hanger"] },
  { id: "Wardrobe", name: "Clothes Storage / Wardrobe", category: "Essentials", component: WardrobeIcon, tags: ["clothes storage", "wardrobe", "closet", "chest of drawers"] },
  { id: "Iron", name: "Iron", category: "Essentials", component: IronIcon, tags: ["iron", "ironing"] },
  { id: "Hairdryer", name: "Hairdryer", category: "Essentials", component: HairdryerIcon, tags: ["hairdryer", "hair dryer", "blow dryer"] },
  { id: "Toiletries", name: "Shampoo / Soap / Conditioner", category: "Essentials", component: ToiletriesIcon, tags: ["shampoo", "conditioner", "body soap", "shower gel", "soap", "toiletries"] },
  { id: "ShowerHead", name: "Rain / Outdoor Shower", category: "Essentials", component: ShowerHead, tags: ["shower", "rain shower", "outdoor shower"] },
  { id: "Bath", name: "Bathtub / Hot Tub", category: "Essentials", component: Bath, tags: ["bath", "bathtub", "tub", "hot tub", "jacuzzi"] },
  { id: "Droplets", name: "Bidet / Water", category: "Essentials", component: Droplets, tags: ["bidet", "water"] },
  { id: "Tv", name: "Smart TV / HDTV", category: "Essentials", component: Tv, tags: ["hdtv", "smart tv", "television", "netflix", "tv"] },
  { id: "Blinds", name: "Room-Darkening Blinds", category: "Essentials", component: Blinds, tags: ["blinds", "curtains", "blackout", "room-darkening"] },
  { id: "Home", name: "Entire / Single-Level Home", category: "Essentials", component: Home, tags: ["single-level home", "entire", "villa", "house", "home"] },
  { id: "Sofa", name: "Living Lounge", category: "Essentials", component: Sofa, tags: ["sofa", "couch", "living room", "lounge"] },
  { id: "Laptop", name: "Dedicated Workspace", category: "Essentials", component: Laptop, tags: ["dedicated workspace", "workspace", "desk", "laptop", "office"] },
  { id: "PackageCheck", name: "Essentials", category: "Essentials", component: PackageCheck, tags: ["essentials", "towels", "basics"] },

  // Climate & Comfort
  { id: "AirVent", name: "Air Conditioning", category: "Climate & Comfort", component: AirVent, tags: ["air conditioning", "window ac", "split-type", "ac", "aircon"] },
  { id: "Fan", name: "Ceiling / Portable Fan", category: "Climate & Comfort", component: Fan, tags: ["ceiling fan", "portable fans", "fan"] },
  { id: "Thermometer", name: "Hot Water", category: "Climate & Comfort", component: Thermometer, tags: ["hot water", "geyser", "water heater"] },
  { id: "ThermometerSun", name: "Heating", category: "Climate & Comfort", component: ThermometerSun, tags: ["heating", "heater"] },
  { id: "Flame", name: "Fireplace / Bonfire / BBQ", category: "Climate & Comfort", component: Flame, tags: ["fireplace", "bonfire", "barbecue", "bbq", "grill"] },

  // Food & Dining
  { id: "Coffee", name: "Coffee / Coffee Maker", category: "Food & Dining", component: Coffee, tags: ["coffee maker", "coffee", "breakfast", "espresso", "cafe"] },
  { id: "Kettle", name: "Electric Kettle", category: "Food & Dining", component: KettleIcon, tags: ["kettle", "tea"] },
  { id: "Toaster", name: "Toaster", category: "Food & Dining", component: ToasterIcon, tags: ["toaster", "toast"] },
  { id: "Blender", name: "Blender", category: "Food & Dining", component: BlenderIcon, tags: ["blender", "mixer", "juicer"] },
  { id: "Kitchen", name: "Equipped Kitchen", category: "Food & Dining", component: KitchenIcon, tags: ["full kitchen", "kitchenette", "kitchen"] },
  { id: "CookingPot", name: "Cooker & Cooking Basics", category: "Food & Dining", component: CookingPot, tags: ["cooking basics", "gas cooker", "electric cooker", "rice cooker", "cooker", "cooking"] },
  { id: "UtensilsCrossed", name: "Dining Table", category: "Food & Dining", component: UtensilsCrossed, tags: ["dining table", "outdoor dining"] },
  { id: "Utensils", name: "Crockery & Cutlery", category: "Food & Dining", component: Utensils, tags: ["crockery", "cutlery", "utensils", "dining", "tableware"] },
  { id: "ChefHat", name: "Private Chef Available", category: "Food & Dining", component: ChefHat, tags: ["chef", "catering", "meals"] },
  { id: "Refrigerator", name: "Fridge / Freezer", category: "Food & Dining", component: Refrigerator, tags: ["mini fridge", "fridge", "refrigerator", "freezer", "mini bar"] },
  { id: "Microwave", name: "Microwave Oven", category: "Food & Dining", component: Microwave, tags: ["microwave", "oven"] },
  { id: "Wine", name: "Wine Glasses / Bar", category: "Food & Dining", component: Wine, tags: ["wine glasses", "wine", "bar", "cocktail", "drinks"] },

  // Outdoors & Views
  { id: "Waves", name: "Swimming Pool", category: "Outdoors & Views", component: Waves, tags: ["infinity pool", "private pool", "shared pool", "shared outdoor pool", "swimming pool", "pool view", "pool"] },
  { id: "Trees", name: "Garden / Patio", category: "Outdoors & Views", component: Trees, tags: ["back garden", "garden view", "park view", "courtyard view", "garden", "patio", "lawn", "trees"] },
  { id: "Sprout", name: "Paddy Field / Nature View", category: "Outdoors & Views", component: Sprout, tags: ["paddy field", "nature"] },
  { id: "Balcony", name: "Patio / Balcony", category: "Outdoors & Views", component: BalconyIcon, tags: ["patio or balcony", "private balcony", "balcony"] },
  { id: "Mountain", name: "Scenic / Mountain View", category: "Outdoors & Views", component: Mountain, tags: ["terrace", "mountain", "view"] },
  { id: "Armchair", name: "Outdoor Furniture", category: "Outdoors & Views", component: Armchair, tags: ["outdoor furniture", "lounge chair"] },
  { id: "Sun", name: "Sun Loungers / Deck", category: "Outdoors & Views", component: Sun, tags: ["sun loungers", "sun deck", "solarium"] },
  { id: "Umbrella", name: "Beach / Resort Access", category: "Outdoors & Views", component: Umbrella, tags: ["beach access", "resort access", "beach", "sea", "ocean", "gazebo"] },
  { id: "Car", name: "Free Parking", category: "Outdoors & Views", component: Car, tags: ["free parking", "on-street parking", "parking", "garage", "car"] },

  // Wellness & Leisure
  { id: "BookOpen", name: "Books & Reading Material", category: "Wellness & Leisure", component: BookOpen, tags: ["books", "reading material", "library"] },
  { id: "Dices", name: "Board Games", category: "Wellness & Leisure", component: Dices, tags: ["board games"] },
  { id: "Gamepad2", name: "Games & Pool Table", category: "Wellness & Leisure", component: Gamepad2, tags: ["pool table", "games", "console", "entertainment"] },
  { id: "Speaker", name: "Sound System", category: "Wellness & Leisure", component: Speaker, tags: ["sound system", "bluetooth sound", "speaker", "audio", "music"] },
  { id: "Flower2", name: "Yoga / Meditation", category: "Wellness & Leisure", component: Flower2, tags: ["yoga", "meditation", "wellness", "zen", "spa"] },
  { id: "Dumbbell", name: "Exercise / Fitness Gym", category: "Wellness & Leisure", component: Dumbbell, tags: ["exercise equipment", "gym", "fitness", "workout", "weights"] },
  { id: "Sparkles", name: "Housekeeping / Cleaning", category: "Wellness & Leisure", component: Sparkles, tags: ["housekeeping", "cleaning available", "dishwasher", "clean"] },
  { id: "SprayCan", name: "Cleaning Products", category: "Wellness & Leisure", component: SprayCan, tags: ["cleaning products", "sanitizer", "disinfectant"] },

  // Services & Safety
  { id: "Baby", name: "High Chair / Family", category: "Services & Safety", component: Baby, tags: ["high chair", "crib", "baby", "child"] },
  { id: "Dog", name: "Pet Friendly", category: "Services & Safety", component: Dog, tags: ["pets allowed", "pet friendly", "pet", "dog", "cat"] },
  { id: "FireExtinguisher", name: "Fire Extinguisher", category: "Services & Safety", component: FireExtinguisher, tags: ["fire extinguisher", "extinguisher"] },
  { id: "BriefcaseMedical", name: "First Aid Kit", category: "Services & Safety", component: BriefcaseMedical, tags: ["first aid", "medical", "kit"] },
  { id: "Cctv", name: "Security Cameras", category: "Services & Safety", component: Cctv, tags: ["security cameras", "cctv", "camera"] },
  { id: "Grid2x2", name: "Window Guards", category: "Services & Safety", component: Grid2x2, tags: ["window guards", "guards"] },
  { id: "BugOff", name: "Mosquito Net", category: "Services & Safety", component: BugOff, tags: ["mosquito net", "mosquito", "insect"] },
  { id: "ShieldCheck", name: "24/7 Security", category: "Services & Safety", component: ShieldCheck, tags: ["security", "guard", "secure"] },
  { id: "Lock", name: "Smart Lock / Safe", category: "Services & Safety", component: Lock, tags: ["smart lock", "safe", "lock", "locker"] },
  { id: "KeyRound", name: "Self Check-in", category: "Services & Safety", component: KeyRound, tags: ["self check-in", "checkin", "check-in", "key"] },
  { id: "DoorOpen", name: "Private Entrance", category: "Services & Safety", component: DoorOpen, tags: ["private entrance", "entrance"] },
  { id: "Luggage", name: "Luggage Drop-off", category: "Services & Safety", component: Luggage, tags: ["luggage", "baggage"] },
  { id: "CalendarDays", name: "Long-Term Stays", category: "Services & Safety", component: CalendarDays, tags: ["long-term stays", "long term"] },
  { id: "Elevator", name: "Lift / Elevator", category: "Services & Safety", component: ElevatorIcon, tags: ["lift", "elevator"] },
  { id: "UserCheck", name: "Building Staff", category: "Services & Safety", component: UserCheck, tags: ["building staff", "staff"] },
  { id: "Bell", name: "Concierge / Caretaker", category: "Services & Safety", component: Bell, tags: ["concierge", "caretaker", "bell", "reception"] },
  { id: "WashingMachine", name: "Washing Machine / Dryer", category: "Services & Safety", component: WashingMachine, tags: ["washing machine", "free washer", "washer", "tumble dryer", "dryer", "launderette", "laundry"] },
  { id: "DryingRack", name: "Clothes Drying Rack", category: "Services & Safety", component: DryingRackIcon, tags: ["clothes drying rack", "drying rack"] },
  { id: "Zap", name: "Power Backup / EV Charger", category: "Services & Safety", component: Zap, tags: ["ev", "charger", "power", "backup", "generator"] },
  { id: "CigaretteOff", name: "Non-Smoking Rooms", category: "Services & Safety", component: CigaretteOff, tags: ["no smoking", "non-smoking", "smoke free"] },
];

const ICONS_MAP: Record<string, React.ComponentType<IconProps>> = {
  ...AMENITY_ICONS.reduce((acc, item) => {
    acc[item.id] = item.component;
    return acc;
  }, {} as Record<string, React.ComponentType<IconProps>>),
  Check,
  HelpCircle,
};

// Precomputed tag-to-icon list sorted by tag length descending so specific phrases
// (e.g. "pool table", "hot water", "window guards", "hairdryer") always match
// before shorter generic words (e.g. "pool", "water", "dryer").
const SORTED_TAG_RULES: { tag: string; id: string }[] = AMENITY_ICONS.flatMap((item) =>
  item.tags.map((tag) => ({ tag, id: item.id }))
).sort((a, b) => b.tag.length - a.tag.length);

/**
 * Smart auto-detector: matches an amenity label to an exact, literal icon.
 */
export function detectAmenityIcon(amenityLabel: string): string {
  if (!amenityLabel) return "Check";
  const clean = amenityLabel.toLowerCase().trim();

  for (const rule of SORTED_TAG_RULES) {
    if (clean.includes(rule.tag)) {
      return rule.id;
    }
  }

  if (clean.includes("sea") || clean.includes("ocean")) return "Umbrella";
  if (clean.includes("heritage") || clean.includes("tour")) return "Home";
  if (clean.includes("market") || clean.includes("walk")) return "Trees";
  return "Check";
}

export type ParsedAmenity = {
  name: string;
  icon?: string;
};

/**
 * Normalizes an amenity item whether it is a string or an object.
 */
export function parseAmenity(raw: string | { name?: string; icon?: string } | unknown): ParsedAmenity {
  if (!raw) return { name: "", icon: "Check" };

  if (typeof raw === "string") {
    if (raw.includes("|")) {
      const [name, iconPart] = raw.split("|");
      const icon = iconPart.replace(/^icon:/, "").trim();
      return { name: name.trim(), icon: icon || detectAmenityIcon(name) };
    }
    return { name: raw.trim(), icon: detectAmenityIcon(raw) };
  }

  if (typeof raw === "object" && raw !== null) {
    const obj = raw as { name?: string; icon?: string };
    const name = obj.name || "";
    const icon = obj.icon || detectAmenityIcon(name);
    return { name, icon };
  }

  return { name: String(raw), icon: "Check" };
}

/**
 * Universal AmenityIcon renderer.
 * Handles Lucide icons, custom SVG icons, image URLs, and inline SVGs.
 */
export function AmenityIcon({
  icon,
  fallback = "Check",
  className = "w-4 h-4",
}: {
  icon?: string;
  fallback?: string;
  className?: string;
}) {
  const iconKey = icon || fallback;

  if (iconKey && (iconKey.startsWith("http://") || iconKey.startsWith("https://") || iconKey.startsWith("/"))) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={iconKey}
        alt=""
        aria-hidden="true"
        className={`${className} object-contain`}
      />
    );
  }

  if (iconKey && iconKey.trim().startsWith("<svg")) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block ${className}`}
        dangerouslySetInnerHTML={{ __html: iconKey }}
      />
    );
  }

  const Component = ICONS_MAP[iconKey] || ICONS_MAP[fallback] || Check;
  return <Component className={className} />;
}
