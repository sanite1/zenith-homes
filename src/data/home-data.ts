export interface SunPathCard {
  id: string;
  name: string;
  blurb: string;
  badge: string;
  badgeTone: "delivered" | "selling" | "rising";
  image: "jahi" | "grandeur" | "exterior" | "kado" | "idu";
  flagship: boolean;
  cta: { label: string; to: string };
}

export const SUN_PATH_CARDS: SunPathCard[] = [
  {
    id: "guzape",
    name: "Zenith Terraces",
    blurb: "Guzape · three floors of light, lived in since 2025",
    badge: "SUN RISEN · DELIVERED",
    badgeTone: "delivered",
    image: "exterior",
    flagship: false,
    cta: { label: "SEE THE STORY →", to: "/projects#guzape" },
  },
  {
    id: "kado",
    name: "Kado Homes",
    blurb: "Kado · one fully detached 7-bed duplex",
    badge: "HIGH NOON · SOLD",
    badgeTone: "delivered",
    image: "kado",
    flagship: false,
    cta: { label: "SEE THE STORY →", to: "/projects#kado" },
  },
  {
    id: "jahi",
    name: "The Dream Home",
    blurb: "Jahi · 4 units of 4-bed terraces, shell or fully finished",
    badge: "DAYBREAK · NOW SELLING",
    badgeTone: "selling",
    image: "jahi",
    flagship: true,
    cta: { label: "PAYMENT PLANS →", to: "/projects#jahi" },
  },
  {
    id: "grandeur",
    name: "Grandeur Jahi",
    blurb: "Jahi · 5 units of 5-bed terraces, shell or fully finished",
    badge: "NOW SELLING",
    badgeTone: "selling",
    image: "grandeur",
    flagship: false,
    cta: { label: "SEE THE STORY →", to: "/projects#grandeur" },
  },
  {
    id: "idu",
    name: "Idu Estate",
    blurb: "Idu · family homes, gardens and playgrounds, coming up",
    badge: "ON THE HORIZON · RISING",
    badgeTone: "rising",
    image: "idu",
    flagship: false,
    cta: { label: "SEE THE STORY →", to: "/projects#idu" },
  },
];

export interface HomeStat {
  value: string;
  label: string;
  gold: boolean;
}

export const HOME_STATS: HomeStat[] = [
  { value: "100%", label: "Quality, no shortcuts ever", gold: false },
  { value: "0", label: "Hidden fees in any plan", gold: true },
  { value: "24/7", label: "After-sales care, long after keys", gold: false },
];

export const INSIDE_FEATURES: string[] = [
  "Spacious open-plan living, flooded with light",
  "Elegant baths with premium fixtures",
  "Private balconies over gated, green streets",
];

export const INSIDE_CALLOUTS: string[] = [
  "Designer kitchens, stone & light",
  "Smart-home control as standard",
  "Energy-efficient, eco materials",
];

export interface ExperienceCard {
  id: "morning" | "noon" | "evening";
  title: string;
  body: string;
}

export const HOME_EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: "morning",
    title: "Move-in day",
    body: "Our team walks with you from the first spark of inspiration to move-in day and beyond.",
  },
  {
    id: "noon",
    title: "Life at the zenith",
    body: "Community events, workshops and neighbourly gatherings, where friendships bloom and thrive.",
  },
  {
    id: "evening",
    title: "Every evening after",
    body: "Maintenance and care teams on hand 24/7, keeping your home a haven year after year.",
  },
];
