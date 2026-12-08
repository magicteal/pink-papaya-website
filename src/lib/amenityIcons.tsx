import React from "react";
import {
  Waves,
  Wifi,
  EthernetPort,
  AirVent,
  Tv,
  Coffee,
  Croissant,
  Bed,
  BedDouble,
  ShowerHead,
  Bath,
  CookingPot,
  Utensils,
  UtensilsCrossed,
  Car,
  SquareParking,
  Trees,
  TreePalm,
  Mountain,
  Umbrella,
  Dog,
  PawPrint,
  Dumbbell,
  Sparkles,
  Sparkle,
  SoapDispenserDroplet,
  SprayCan,
  Shirt,
  WashingMachine,
  ShieldCheck,
  Cctv,
  FireExtinguisher,
  BriefcaseMedical,
  Bell,
  ConciergeBell,
  Wine,
  Refrigerator,
  Flame,
  Heater,
  Zap,
  CigaretteOff,
  Sofa,
  Armchair,
  Fan,
  Gamepad2,
  Dices,
  Droplets,
  Droplet,
  Wind,
  Key,
  KeyRound,
  Lock,
  ChefHat,
  Home,
  Hotel,
  Building2,
  DoorOpen,
  Blinds,
  Luggage,
  CalendarDays,
  BookOpen,
  Baby,
  Speaker,
  Bug,
  UserRound,
  Check,
  Sun,
  Microwave,
  Laptop,
  Flower2,
  Blend,
  Sandwich,
  HelpCircle,
} from "lucide-react";

export type AmenityCategory =
  | "Essentials"
  | "Climate & Comfort"
  | "Food & Dining"
  | "Outdoors & Views"
  | "Wellness & Leisure"
  | "Services & Safety";

type IconComponent = React.ComponentType<{ className?: string; size?: number | string; strokeWidth?: number }>;

export interface AmenityIconItem {
  id: string;
  name: string;
  category: AmenityCategory;
  component: IconComponent;
  tags: string[];
}

/**
 * Icons offered in the admin picker. Ids are what gets stored on a stay, so existing ids
 * must never be renamed or removed — only added to.
 */
export const AMENITY_ICONS: AmenityIconItem[] = [
  // Essentials
  { id: "Wifi", name: "Wi-Fi", category: "Essentials", component: Wifi, tags: ["wifi", "internet"] },
  { id: "EthernetPort", name: "Ethernet", category: "Essentials", component: EthernetPort, tags: ["ethernet"] },
  { id: "Bed", name: "Bed", category: "Essentials", component: Bed, tags: ["bed"] },
  { id: "BedDouble", name: "Bed Linen / Pillows", category: "Essentials", component: BedDouble, tags: ["linen", "pillows"] },
  { id: "ShowerHead", name: "Shower", category: "Essentials", component: ShowerHead, tags: ["shower"] },
  { id: "Bath", name: "Bathtub", category: "Essentials", component: Bath, tags: ["bath", "bathtub"] },
  { id: "Droplet", name: "Hot Water", category: "Essentials", component: Droplet, tags: ["hot water"] },
  { id: "Wind", name: "Hairdryer", category: "Essentials", component: Wind, tags: ["hairdryer"] },
  { id: "SoapDispenserDroplet", name: "Toiletries", category: "Essentials", component: SoapDispenserDroplet, tags: ["shampoo", "soap", "shower gel", "toiletries"] },
  { id: "Sparkle", name: "Essentials", category: "Essentials", component: Sparkle, tags: ["essentials"] },
  { id: "Tv", name: "TV", category: "Essentials", component: Tv, tags: ["tv"] },
  { id: "Home", name: "Entire Home", category: "Essentials", component: Home, tags: ["home", "villa"] },
  { id: "Sofa", name: "Living Lounge", category: "Essentials", component: Sofa, tags: ["sofa", "lounge"] },
  { id: "Laptop", name: "Dedicated Workspace", category: "Essentials", component: Laptop, tags: ["workspace", "desk"] },
  { id: "Shirt", name: "Wardrobe / Hangers / Iron", category: "Essentials", component: Shirt, tags: ["iron", "hangers", "wardrobe"] },
  { id: "Blinds", name: "Room-darkening Blinds", category: "Essentials", component: Blinds, tags: ["blinds", "curtains"] },
  { id: "BookOpen", name: "Books & Reading", category: "Essentials", component: BookOpen, tags: ["books", "reading"] },

  // Climate & Comfort
  { id: "AirVent", name: "Air Conditioning", category: "Climate & Comfort", component: AirVent, tags: ["air conditioning", "ac"] },
  { id: "Fan", name: "Fan", category: "Climate & Comfort", component: Fan, tags: ["fan"] },
  { id: "Heater", name: "Heating", category: "Climate & Comfort", component: Heater, tags: ["heating", "heater"] },
  { id: "Flame", name: "Fireplace / BBQ", category: "Climate & Comfort", component: Flame, tags: ["fireplace", "bbq", "barbecue"] },

  // Food & Dining
  { id: "Coffee", name: "Coffee / Kettle", category: "Food & Dining", component: Coffee, tags: ["coffee", "kettle", "tea"] },
  { id: "Croissant", name: "Breakfast", category: "Food & Dining", component: Croissant, tags: ["breakfast"] },
  { id: "CookingPot", name: "Kitchen / Cooking", category: "Food & Dining", component: CookingPot, tags: ["kitchen", "cooker", "cooking"] },
  { id: "Utensils", name: "Crockery & Cutlery", category: "Food & Dining", component: Utensils, tags: ["cutlery", "crockery"] },
  { id: "UtensilsCrossed", name: "Dining Table / Area", category: "Food & Dining", component: UtensilsCrossed, tags: ["dining"] },
  { id: "ChefHat", name: "Private Chef", category: "Food & Dining", component: ChefHat, tags: ["chef"] },
  { id: "Refrigerator", name: "Fridge / Freezer", category: "Food & Dining", component: Refrigerator, tags: ["fridge", "freezer"] },
  { id: "Microwave", name: "Microwave", category: "Food & Dining", component: Microwave, tags: ["microwave"] },
  { id: "Sandwich", name: "Toaster", category: "Food & Dining", component: Sandwich, tags: ["toaster"] },
  { id: "Blend", name: "Blender", category: "Food & Dining", component: Blend, tags: ["blender"] },
  { id: "Wine", name: "Wine Glasses / Bar", category: "Food & Dining", component: Wine, tags: ["wine", "bar"] },

  // Outdoors & Views
  { id: "Waves", name: "Swimming Pool", category: "Outdoors & Views", component: Waves, tags: ["pool"] },
  { id: "Trees", name: "Garden / Green View", category: "Outdoors & Views", component: Trees, tags: ["garden", "view"] },
  { id: "Armchair", name: "Patio / Balcony / Outdoor Seating", category: "Outdoors & Views", component: Armchair, tags: ["patio", "balcony", "furniture"] },
  { id: "Mountain", name: "Scenic View", category: "Outdoors & Views", component: Mountain, tags: ["scenic", "hill"] },
  { id: "Sun", name: "Sun Loungers / Sun Deck", category: "Outdoors & Views", component: Sun, tags: ["sun lounger", "sun deck"] },
  { id: "TreePalm", name: "Beach Access", category: "Outdoors & Views", component: TreePalm, tags: ["beach"] },
  { id: "Umbrella", name: "Gazebo / Shade", category: "Outdoors & Views", component: Umbrella, tags: ["gazebo", "umbrella"] },
  { id: "Car", name: "Parking", category: "Outdoors & Views", component: Car, tags: ["parking"] },
  { id: "SquareParking", name: "Free Parking", category: "Outdoors & Views", component: SquareParking, tags: ["free parking"] },
  { id: "Hotel", name: "Resort Access", category: "Outdoors & Views", component: Hotel, tags: ["resort"] },

  // Wellness & Leisure
  { id: "Flower2", name: "Yoga / Meditation", category: "Wellness & Leisure", component: Flower2, tags: ["yoga", "meditation"] },
  { id: "Dumbbell", name: "Gym / Exercise", category: "Wellness & Leisure", component: Dumbbell, tags: ["gym", "exercise"] },
  { id: "Droplets", name: "Hot Tub / Jacuzzi", category: "Wellness & Leisure", component: Droplets, tags: ["hot tub", "jacuzzi"] },
  { id: "Gamepad2", name: "Games Console", category: "Wellness & Leisure", component: Gamepad2, tags: ["console", "pool table"] },
  { id: "Dices", name: "Board Games", category: "Wellness & Leisure", component: Dices, tags: ["board games"] },
  { id: "Speaker", name: "Sound System", category: "Wellness & Leisure", component: Speaker, tags: ["sound system", "speaker"] },
  { id: "Sparkles", name: "Housekeeping / Cleaning", category: "Wellness & Leisure", component: Sparkles, tags: ["housekeeping", "cleaning"] },
  { id: "Baby", name: "High Chair / Cot", category: "Wellness & Leisure", component: Baby, tags: ["high chair", "cot", "crib"] },

  // Services & Safety
  { id: "Dog", name: "Pet Friendly", category: "Services & Safety", component: Dog, tags: ["pet friendly"] },
  { id: "PawPrint", name: "Pets Allowed", category: "Services & Safety", component: PawPrint, tags: ["pets"] },
  { id: "ShieldCheck", name: "Security / Window Guards", category: "Services & Safety", component: ShieldCheck, tags: ["security", "guards"] },
  { id: "Cctv", name: "Security Cameras", category: "Services & Safety", component: Cctv, tags: ["camera", "cctv"] },
  { id: "FireExtinguisher", name: "Fire Extinguisher", category: "Services & Safety", component: FireExtinguisher, tags: ["fire extinguisher"] },
  { id: "BriefcaseMedical", name: "First Aid Kit", category: "Services & Safety", component: BriefcaseMedical, tags: ["first aid"] },
  { id: "Lock", name: "Safe", category: "Services & Safety", component: Lock, tags: ["safe"] },
  { id: "Key", name: "Smart Lock", category: "Services & Safety", component: Key, tags: ["smart lock"] },
  { id: "KeyRound", name: "Self Check-in", category: "Services & Safety", component: KeyRound, tags: ["self check-in"] },
  { id: "DoorOpen", name: "Private Entrance", category: "Services & Safety", component: DoorOpen, tags: ["private entrance"] },
  { id: "Bell", name: "Concierge / Caretaker", category: "Services & Safety", component: Bell, tags: ["concierge", "caretaker"] },
  { id: "UserRound", name: "On-site Staff", category: "Services & Safety", component: UserRound, tags: ["staff"] },
  { id: "ConciergeBell", name: "Luggage Drop-off", category: "Services & Safety", component: ConciergeBell, tags: ["luggage"] },
  { id: "Luggage", name: "Luggage", category: "Services & Safety", component: Luggage, tags: ["luggage"] },
  { id: "WashingMachine", name: "Washing Machine / Laundry", category: "Services & Safety", component: WashingMachine, tags: ["washer", "laundry", "dryer"] },
  { id: "CalendarDays", name: "Long-term Stays", category: "Services & Safety", component: CalendarDays, tags: ["long-term"] },
  { id: "Building2", name: "Lift / Building", category: "Services & Safety", component: Building2, tags: ["lift", "elevator"] },
  { id: "Bug", name: "Mosquito Net", category: "Services & Safety", component: Bug, tags: ["mosquito"] },
  { id: "Zap", name: "Power Backup / EV Charger", category: "Services & Safety", component: Zap, tags: ["power backup", "ev charger"] },
  { id: "CigaretteOff", name: "Non-Smoking", category: "Services & Safety", component: CigaretteOff, tags: ["no smoking"] },
];

const ICONS_MAP: Record<string, IconComponent> = {
  ...AMENITY_ICONS.reduce((acc, item) => {
    acc[item.id] = item.component;
    return acc;
  }, {} as Record<string, IconComponent>),
  Check,
  HelpCircle,
};

/**
 * Ordered rules: first match wins, so specific phrases sit above generic ones
 * ("pool table" before "pool", "fire extinguisher" before "fire", "hot tub" before "bath").
 * Every pattern is anchored on word boundaries — the old substring matcher read
 * "drying r-ac-k" as air-conditioning and "fire extinguisher" as a fireplace.
 * Covers every amenity label currently in the stays data.
 */
const RULES: [RegExp, string][] = [
  [/\bpool table\b/, "Gamepad2"],
  [/\bpool view\b/, "Waves"],
  [/\b(hot tub|jacuzzi|spa bath)\b/, "Droplets"],
  [/\b(pool|swimming)\b/, "Waves"],
  [/\bfire extinguisher\b/, "FireExtinguisher"],
  [/\bfirst aid\b/, "BriefcaseMedical"],
  [/\b(security camera|cameras?|cctv)\b/, "Cctv"],
  [/\b(window guards?|security|guard)\b/, "ShieldCheck"],
  [/\bsmoke alarm|carbon monoxide/, "ShieldCheck"],
  [/\bhair ?dryer\b/, "Wind"],
  [/\b(hot water|geyser|water heater)\b/, "Droplet"],
  [/\b(shampoo|conditioner|soap|shower gel|body wash|toiletries|hand ?wash)\b/, "SoapDispenserDroplet"],
  [/\bessentials\b/, "Sparkle"],
  [/\b(outdoor shower|shower|bidet)\b/, "ShowerHead"],
  [/\b(bath|bathtub)\b/, "Bath"],
  [/\bethernet\b/, "EthernetPort"],
  [/\b(wi-?fi|internet|broadband)\b/, "Wifi"],
  [/\b(tv|hdtv|television|netflix|prime video|fire tv)\b/, "Tv"],
  [/\b(sound system|speakers?|bluetooth)\b/, "Speaker"],
  [/\b(mini fridge|fridge|refrigerator|freezer)\b/, "Refrigerator"],
  [/\bmicrowave\b/, "Microwave"],
  [/\btoaster\b/, "Sandwich"],
  [/\bblender\b/, "Blend"],
  [/\bdishwasher\b/, "Utensils"],
  [/\b(coffee|kettle|tea|espresso)\b/, "Coffee"],
  [/\bbreakfast\b/, "Croissant"],
  [/\b(private )?chef\b/, "ChefHat"],
  [/\b(barbecue|bbq|grill|fireplace|fire pit|bonfire)\b/, "Flame"],
  [/\b(kitchen|kitchenette|cooker|cooking|stove|hob|oven)\b/, "CookingPot"],
  [/\b(crockery|cutlery|tableware)\b/, "Utensils"],
  [/\bdining\b/, "UtensilsCrossed"],
  [/\b(wine|bar|cocktail)\b/, "Wine"],
  [/\bself check-?in\b|\bkeypad\b|\blockbox\b/, "KeyRound"],
  [/\bsmart lock\b/, "Key"],
  [/\bsafe\b/, "Lock"],
  [/\bprivate entrance\b/, "DoorOpen"],
  [/\b(washer|washing machine|tumble dryer|dryer|laundry|launderette)\b/, "WashingMachine"],
  [/\b(iron|ironing|hangers?|clothes storage|wardrobe|drawers|drying rack)\b/, "Shirt"],
  [/\b(bed linen|linen|pillows|blankets|towels)\b/, "BedDouble"],
  [/\b(high chair|cot|crib|baby|children)\b/, "Baby"],
  [/\b(king|queen|double|single)? ?bed\b/, "Bed"],
  [/\b(air ?con(ditioning)?|ac unit|split-type|\bac\b)/, "AirVent"],
  [/\bheating|heater\b/, "Heater"],
  [/\bfans?\b/, "Fan"],
  [/\b(room-darkening|blackout|blinds|curtains)\b/, "Blinds"],
  [/\b(workspace|desk|work from)\b/, "Laptop"],
  [/\b(books|reading|library)\b/, "BookOpen"],
  [/\bboard games?\b/, "Dices"],
  [/\b(games|console|playstation|xbox)\b/, "Gamepad2"],
  [/\b(gym|exercise|fitness)\b/, "Dumbbell"],
  [/\b(yoga|meditation)\b/, "Flower2"],
  [/\b(housekeeping|cleaning)\b/, "Sparkles"],
  [/\b(building staff|staff|caretaker|host greets)\b/, "UserRound"],
  [/\bconcierge\b/, "Bell"],
  [/\bluggage\b/, "Luggage"],
  [/\b(long-term|long term)\b/, "CalendarDays"],
  [/\b(lift|elevator)\b/, "Building2"],
  [/\bsingle-level|entire (home|villa)\b/, "Home"],
  [/\bresort\b/, "Hotel"],
  [/\bbeach\b/, "TreePalm"],
  [/\bsun ?loungers?|sun ?deck\b/, "Sun"],
  [/\b(free )?(on-street )?parking\b/, "SquareParking"],
  [/\b(garden|park|paddy|courtyard|field|green) view\b/, "Trees"],
  [/\b(sea|ocean|river|lake|mountain|hill) view\b/, "Mountain"],
  [/\b(garden|lawn|backyard|back garden)\b/, "Trees"],
  [/\b(patio|balcony|terrace|veranda|outdoor furniture|outdoor seating)\b/, "Armchair"],
  [/\bmosquito\b/, "Bug"],
  [/\bpets?\b/, "PawPrint"],
  [/\b(no smoking|non-smoking)\b/, "CigaretteOff"],
  [/\b(power backup|generator|inverter|ev charger)\b/, "Zap"],
  [/\b(gazebo|umbrella|shade)\b/, "Umbrella"],
  [/\b(sofa|lounge|living room)\b/, "Sofa"],
  [/\bview\b/, "Mountain"],
];

/** Picks the most relevant icon id for an amenity label. Never returns a plain tick. */
export function detectAmenityIcon(amenityLabel: string): string {
  if (!amenityLabel) return "Sparkle";
  const clean = amenityLabel.toLowerCase().replace(/[–—]/g, "-").trim();
  for (const [re, id] of RULES) {
    if (re.test(clean)) return id;
  }
  return "Sparkle";
}

export type ParsedAmenity = {
  name: string;
  icon?: string;
};

/** A stored icon is honoured unless it is the old generic tick/unknown, which we re-detect. */
function resolveIcon(name: string, stored?: string) {
  const s = stored?.trim();
  if (!s || s === "Check" || s === "HelpCircle") return detectAmenityIcon(name);
  return s;
}

/**
 * Normalizes an amenity item whether it is a string or an object
 */
export function parseAmenity(raw: string | { name?: string; icon?: string } | unknown): ParsedAmenity {
  if (!raw) return { name: "", icon: "Sparkle" };

  if (typeof raw === "string") {
    // Serialized like "Infinity Pool|icon:Waves" or "Infinity Pool|Waves"
    if (raw.includes("|")) {
      const [name, iconPart] = raw.split("|");
      const icon = iconPart.replace(/^icon:/, "").trim();
      return { name: name.trim(), icon: resolveIcon(name, icon) };
    }
    return { name: raw.trim(), icon: detectAmenityIcon(raw) };
  }

  if (typeof raw === "object" && raw !== null) {
    const obj = raw as { name?: string; icon?: string };
    const name = obj.name || "";
    return { name, icon: resolveIcon(name, obj.icon) };
  }

  return { name: String(raw), icon: "Sparkle" };
}

/**
 * Universal AmenityIcon renderer
 * Handles Lucide icons, custom image URLs (/uploads/..., https://...), and inline SVGs
 */
export function AmenityIcon({
  icon,
  fallback = "Sparkle",
  className = "w-4 h-4",
  strokeWidth = 1.6,
}: {
  icon?: string;
  fallback?: string;
  className?: string;
  strokeWidth?: number;
}) {
  const iconKey = icon || fallback;

  // Custom uploaded image URL
  if (iconKey && (iconKey.startsWith("http://") || iconKey.startsWith("https://") || iconKey.startsWith("/"))) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={iconKey} alt="" aria-hidden="true" className={`${className} object-contain`} />
    );
  }

  // Raw inline SVG
  if (iconKey && iconKey.trim().startsWith("<svg")) {
    return (
      <span aria-hidden="true" className={`inline-block ${className}`} dangerouslySetInnerHTML={{ __html: iconKey }} />
    );
  }

  const Component = ICONS_MAP[iconKey] || ICONS_MAP[fallback] || Sparkle;
  return <Component className={className} strokeWidth={strokeWidth} />;
}
