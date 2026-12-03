// ─── Location voiture RDL · Fleet Register ──────────────────────────────────────
// Véhicules disponibles chez Location voiture RDL (Gué de Constantine & Aéroport d'Alger).

export interface Vehicle {
  id: number;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  images: string[];
  specs: {
    seats: number;
    gearbox: "Automatique" | "Manuelle";
    fuel: "Essence" | "Diesel" | "Hybride";
    doors: number;
    ac: boolean;
    wifi: boolean;
  };
  features: string[];
  pricePerDay: number;   // DA
  pricePerWeek?: number; // DA
  pricePerMonth?: number;// DA
  available: boolean;
  description: string;
  power?: string;
  zeroToHundred?: string;
  fuel_consumption?: string;
  bootVolume?: string;
}

export const fleet: Vehicle[] = [
  {
    id: 1,
    slug: "dacia-duster-2024",
    name: "Dacia Duster 2024+",
    brand: "Dacia",
    categoryId: "suv",
    images: ["/cars/duster.jpg"],
    specs: { seats: 5, gearbox: "Manuelle", fuel: "Essence", doors: 5, ac: true, wifi: false },
    features: ["Garde au sol surélevée", "Climatisation", "Écran tactile multimédia", "Aide au stationnement"],
    pricePerDay: 8000,
    pricePerWeek: 52000,
    pricePerMonth: 190000,
    available: true,
    description: "SUV robuste nouvelle génération, spacieux et polyvalent pour rouler sereinement en ville comme sur les grands axes.",
    power: "115 ch",
    zeroToHundred: "10,8 s",
    fuel_consumption: "6,3 L/100 km",
    bootVolume: "478 L",
  },
  {
    id: 2,
    slug: "volkswagen-t-cross",
    name: "Volkswagen T-Cross",
    brand: "Volkswagen",
    categoryId: "suv",
    images: ["/cars/vw.png"],
    specs: { seats: 5, gearbox: "Automatique", fuel: "Essence", doors: 5, ac: true, wifi: false },
    features: ["Banquette arrière coulissante", "Front Assist", "Aide au stationnement Park Pilot", "Climatisation Climatronic"],
    pricePerDay: 10000,
    pricePerWeek: 65000,
    pricePerMonth: 240000,
    available: true,
    description: "SUV urbain allemand moderne, modulable et sécurisant, adapté aux déplacements quotidiens comme aux longs trajets depuis Alger.",
    power: "115 ch",
    zeroToHundred: "10,2 s",
    fuel_consumption: "6,0 L/100 km",
    bootVolume: "455 L",
  },
  {
    id: 3,
    slug: "skoda-fabia",
    name: "Skoda Fabia",
    brand: "Skoda",
    categoryId: "compacte",
    images: ["/cars/fabia.jpg"],
    specs: { seats: 5, gearbox: "Manuelle", fuel: "Essence", doors: 5, ac: true, wifi: false },
    features: ["Écran tactile Bluetooth", "Régulateur de vitesse", "Radar de recul", "Climatisation"],
    pricePerDay: 7000,
    pricePerWeek: 45000,
    pricePerMonth: 165000,
    available: true,
    description: "Citadine compacte fiable et confortable, offrant une tenue de route précise et une consommation bien maîtrisée.",
    power: "110 ch",
    zeroToHundred: "9,9 s",
    fuel_consumption: "5,4 L/100 km",
    bootVolume: "380 L",
  },
  {
    id: 4,
    slug: "seat-ibiza",
    name: "SEAT Ibiza",
    brand: "SEAT",
    categoryId: "compacte",
    images: ["/cars/ibiza.png"],
    specs: { seats: 5, gearbox: "Automatique", fuel: "Essence", doors: 5, ac: true, wifi: false },
    features: ["Boîte automatique", "Connectivité smartphone", "Phares LED", "Caméra de recul"],
    pricePerDay: 7000,
    pricePerWeek: 45000,
    pricePerMonth: 165000,
    available: true,
    description: "Compacte agile au style affirmé, facile à garer en centre-ville et très agréable à conduire au quotidien.",
    power: "110 ch",
    zeroToHundred: "10,1 s",
    fuel_consumption: "5,6 L/100 km",
    bootVolume: "355 L",
  },
  {
    id: 5,
    slug: "fiat-tipo",
    name: "Fiat Tipo",
    brand: "Fiat",
    categoryId: "berline",
    images: ["/cars/fiat.jpg"],
    specs: { seats: 5, gearbox: "Manuelle", fuel: "Essence", doors: 4, ac: true, wifi: false },
    features: ["Grand coffre 520 L", "Régulateur de vitesse", "Climatisation automatique", "Écran tactile"],
    pricePerDay: 7500,
    pricePerWeek: 48000,
    pricePerMonth: 175000,
    available: true,
    description: "Berline familiale spacieuse dotée d'un grand coffre de 520 litres et d'un confort stable pour vos voyages en famille ou déplacements pro.",
    power: "95 ch",
    zeroToHundred: "11,5 s",
    fuel_consumption: "5,8 L/100 km",
    bootVolume: "520 L",
  },
  {
    id: 6,
    slug: "livan-x3-pro",
    name: "Livan X3 Pro",
    brand: "Livan",
    categoryId: "utilitaire",
    images: ["/cars/livan.png"],
    specs: { seats: 5, gearbox: "Automatique", fuel: "Essence", doors: 5, ac: true, wifi: false },
    features: ["Conduite surélevée", "Caméra de recul", "Écran multimédia tactile", "Climatisation"],
    pricePerDay: 7000,
    pricePerWeek: 45000,
    pricePerMonth: 165000,
    available: true,
    description: "Crossover urbain pratique et maniable, idéal pour circuler facilement à Alger avec une position de conduite haute.",
    power: "102 ch",
    zeroToHundred: "11,4 s",
    fuel_consumption: "6,2 L/100 km",
    bootVolume: "400 L",
  },
  {
    id: 7,
    slug: "fiat-500",
    name: "Fiat 500",
    brand: "Fiat",
    categoryId: "economique",
    images: ["/cars/fiat500.png"],
    specs: { seats: 4, gearbox: "Manuelle", fuel: "Essence", doors: 3, ac: true, wifi: false },
    features: ["Format ultra-compact", "Direction assistée City", "Écran tactile Uconnect", "Climatisation"],
    pricePerDay: 6500,
    pricePerWeek: 42000,
    pricePerMonth: 155000,
    available: true,
    description: "Citadine économique emblématique, légère et très simple à stationner partout en ville avec une consommation réduite.",
    power: "70 ch",
    zeroToHundred: "12,9 s",
    fuel_consumption: "4,9 L/100 km",
    bootVolume: "185 L",
  },
];
