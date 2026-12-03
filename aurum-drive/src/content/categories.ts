// ─── Location voiture RDL · Categories Register ──────────────────────────────────
// Clean French copy tailored to the RDL fleet.

export interface Category {
  id: string;
  name: string;
  slug: string;
  minAge: number;
  licenceYears: number;
  deposit: number; // DA
  priceFrom: number; // DA/jour
  description: string;
}

export const categories: Category[] = [
  {
    id: "economique",
    name: "Économique",
    slug: "economique",
    minAge: 21,
    licenceYears: 1,
    deposit: 30000,
    priceFrom: 6500,
    description: "Citadine maniable et sobre pour circuler et stationner facilement en ville.",
  },
  {
    id: "compacte",
    name: "Compacte",
    slug: "compacte",
    minAge: 21,
    licenceYears: 1,
    deposit: 40000,
    priceFrom: 7000,
    description: "Skoda Fabia et SEAT Ibiza : format polyvalent et conduite fluide au quotidien.",
  },
  {
    id: "berline",
    name: "Berline",
    slug: "berline",
    minAge: 23,
    licenceYears: 2,
    deposit: 50000,
    priceFrom: 7500,
    description: "Grand coffre de 520 L et confort routier avec la Fiat Tipo pour la famille ou les affaires.",
  },
  {
    id: "utilitaire",
    name: "Crossover",
    slug: "crossover",
    minAge: 21,
    licenceYears: 2,
    deposit: 45000,
    priceFrom: 7000,
    description: "Livan X3 Pro surélevé, pratique en ville comme sur rocade avec boîte automatique.",
  },
  {
    id: "suv",
    name: "SUV",
    slug: "suv",
    minAge: 23,
    licenceYears: 2,
    deposit: 70000,
    priceFrom: 8000,
    description: "Dacia Duster 2024+ et Volkswagen T-Cross : espace généreux, hauteur de caisse et confort sur route.",
  },
];
