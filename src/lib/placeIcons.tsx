import {
  Anchor,
  Building2,
  Castle,
  Church,
  Coffee,
  Dumbbell,
  Fuel,
  Hospital,
  Landmark,
  MapPin,
  Mountain,
  Music,
  Plane,
  ShoppingBag,
  Store,
  TrainFront,
  Trees,
  UtensilsCrossed,
  Waves,
  Wine,
  type LucideIcon,
} from "lucide-react";

/** Ordered rules — first match wins — mapping a nearby place's name to a fitting icon. */
const RULES: [RegExp, LucideIcon][] = [
  [/\bairport|\bdabolim|\bmopa\b/, Plane],
  [/\b(railway|train|station)\b/, TrainFront],
  [/\b(beach|bay|shore|sea|cove)\b/, Waves],
  [/\b(fort|palace)\b/, Castle],
  [/\b(church|basilica|chapel|cathedral)\b/, Church],
  [/\b(temple|mandir|mosque|museum|heritage|monument)\b/, Landmark],
  [/\b(market|mall|bazaar|shopping|flea)\b/, ShoppingBag],
  [/\b(store|supermarket|grocery|mart)\b/, Store],
  [/\b(cafe|café|coffee|bakery)\b/, Coffee],
  [/\b(restaurant|kitchen|dining|eatery|food)\b/, UtensilsCrossed],
  [/\b(bar|pub|brewery|tavern|lounge)\b/, Wine],
  [/\b(club|night|music|live)\b/, Music],
  [/\b(hospital|clinic|medical|pharmacy|chemist)\b/, Hospital],
  [/\b(gym|fitness|yoga)\b/, Dumbbell],
  [/\b(petrol|fuel|gas)\b/, Fuel],
  [/\b(river|lake|jetty|ferry|port|harbour|harbor|boat)\b/, Anchor],
  [/\b(hill|peak|view ?point|waterfall|falls|trek)\b/, Mountain],
  [/\b(park|garden|forest|sanctuary|wildlife|reserve)\b/, Trees],
  [/\b(city|town|panjim|panaji|mapusa|margao|village|centre|center)\b/, Building2],
];

export function placeIconFor(name?: string): LucideIcon {
  const n = (name || "").toLowerCase();
  for (const [re, Icon] of RULES) if (re.test(n)) return Icon;
  return MapPin;
}
