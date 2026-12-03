export interface ProductFinish {
  name: string;
  color: string;
}

export const DEFAULT_FINISHES: ProductFinish[] = [
  { name: 'Noir Ébène', color: '#0F172A' },
  { name: 'Gris Métallisé', color: '#64748B' },
  { name: 'Blanc Pur', color: '#F8FAFC' },
];

export const DEFAULT_FEATURES: string[] = [
  'Véhicule récent et révisé',
  'Assurance tous risques incluse',
  'Remise immédiate Aéroport Houari Boumediene',
];

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  featured?: boolean;
  createdAt?: string;
  finishes?: ProductFinish[];
  features?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Dacia Duster 2024+',
    description: 'SUV robuste nouvelle génération, spacieux et polyvalent pour la ville comme pour la route.',
    price: 8000,
    originalPrice: 9500,
    image: '/cars/duster.jpg',
    images: ['/cars/duster.jpg'],
    category: 'SUV',
    brand: 'Dacia',
    featured: true,
    features: ['Garde au sol surélevée', 'Écran tactile multimédia', 'Remise directe aéroport'],
  },
  {
    id: 2,
    name: 'Volkswagen T-Cross',
    description: 'SUV urbain allemand compact, modulable et confortable pour tous vos trajets.',
    price: 10000,
    originalPrice: 12000,
    image: '/cars/vw.png',
    images: ['/cars/vw.png'],
    category: 'SUV',
    brand: 'Volkswagen',
    featured: true,
    features: ['Poste de conduite surélevé', 'Aide au stationnement', 'Climatisation Climatronic'],
  },
  {
    id: 3,
    name: 'Skoda Fabia',
    description: 'Compacte fiable et confortable, offrant une conduite précise et sobre.',
    price: 7000,
    originalPrice: 8000,
    image: '/cars/fabia.jpg',
    images: ['/cars/fabia.jpg'],
    category: 'Compacte',
    brand: 'Skoda',
    featured: true,
    features: ['Écran tactile Bluetooth', 'Radar de recul', 'Consommation maîtrisée'],
  },
  {
    id: 4,
    name: 'SEAT Ibiza',
    description: 'Compacte agile avec boîte automatique, pratique en ville et sur voie rapide.',
    price: 7000,
    originalPrice: 8000,
    image: '/cars/ibiza.png',
    images: ['/cars/ibiza.png'],
    category: 'Compacte',
    brand: 'SEAT',
    featured: true,
    features: ['Boîte automatique', 'Phares LED', 'Caméra de recul'],
  },
  {
    id: 5,
    name: 'Fiat Tipo',
    description: 'Berline familiale élégante avec grand coffre de 520 L et confort longue distance.',
    price: 7500,
    originalPrice: 9000,
    image: '/cars/fiat.jpg',
    images: ['/cars/fiat.jpg'],
    category: 'Berline',
    brand: 'Fiat',
    featured: false,
    features: ['Grand coffre 520 L', 'Régulateur de vitesse', 'Confort longue distance'],
  },
  {
    id: 6,
    name: 'Livan X3 Pro',
    description: 'Crossover urbain pratique et surélevé, idéal pour circuler facilement à Alger.',
    price: 7000,
    originalPrice: 8500,
    image: '/cars/livan.png',
    images: ['/cars/livan.png'],
    category: 'Crossover',
    brand: 'Livan',
    featured: false,
    features: ['Boîte automatique', 'Caméra de recul', 'Écran multimédia tactile'],
  },
  {
    id: 7,
    name: 'Fiat 500',
    description: 'Citadine économique compacte et légère, idéale pour la ville avec un tarif accessible.',
    price: 6500,
    originalPrice: 7500,
    image: '/cars/fiat500.png',
    images: ['/cars/fiat500.png'],
    category: 'Économique',
    brand: 'Fiat',
    featured: false,
    features: ['Format compact idéal Alger', 'Direction assistée City', 'Faible consommation'],
  },
];
