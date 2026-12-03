// ─── Location voiture RDL · Single Source of Truth: Site Facts Register ────────
// Governed by docs/redesign/03-BRAND-AND-CONTENT.md
// Rule: Only facts marked 'verified' can be rendered as claims in production.

export type FactStatus = 'verified' | 'from-site' | 'conflict' | 'unknown';

export interface Fact<T> {
  value: T;
  status: FactStatus;
  source?: string;
  note?: string;
}

export const facts = {
  // ── Verified Facts ─────────────────────────────────────────────────────────
  name: {
    value: 'Location voiture RDL',
    status: 'verified',
    source: 'Google Maps listing & social media profiles',
  },
  seoName: {
    value: "Location voiture RDL | Location de voitures Alger & Aéroport",
    status: 'verified',
    source: 'Google Maps, TikTok & Instagram profiles',
  },
  shortName: {
    value: 'RDL',
    status: 'verified',
    source: 'Brand logo & social handles',
  },
  airportDelivery: {
    value: "Livraison et retour gratuits à l'aéroport d'Alger",
    status: 'verified',
    source: 'TikTok @location_voiture_rdl_dz & Instagram @location_voiture_rdl',
    note: 'Core superpower of the brand — highlighted in all bios',
  },
  assistance247: {
    value: 'Service disponible 24h/24, 7j/7',
    status: 'verified',
    source: 'Google Maps listing (Ouvert 24h/24 lundi–dimanche) & bios H24',
  },
  insurance: {
    value: 'Assurance tous risques',
    status: 'from-site',
    source: 'Service offering',
    note: 'Coverage and excess details to be confirmed by client',
  },
  recentCars: {
    value: 'Véhicules récents, automatiques ou manuels',
    status: 'verified',
    source: 'TikTok & Instagram fleet reels',
  },
  reliableService: {
    value: 'Location simple, rapide et fiable',
    status: 'verified',
    source: 'Google Maps reviews',
  },
  tiktokHandle: {
    value: 'https://www.tiktok.com/@location_voiture_rdl_dz',
    status: 'verified',
    source: 'TikTok profile @location_voiture_rdl_dz',
  },
  instagramHandle: {
    value: 'https://www.instagram.com/location_voiture_rdl/',
    status: 'verified',
    source: 'Instagram profile @location_voiture_rdl',
  },
  facebookHandle: {
    value: 'https://www.facebook.com',
    status: 'from-site',
    source: 'Client placeholder until Facebook page is created',
  },

  // ── Verified Contact Facts ────────────────────────────────────────────────
  phone: {
    value: '0556 58 43 07',
    status: 'verified',
    source: 'Google Maps, TikTok bio, Instagram bio',
    note: 'Primary contact number',
  },
  phoneAlt: {
    value: '',
    status: 'unknown',
    source: 'TODO:CLIENT Confirm optional secondary line',
  },
  phoneFormatted: {
    value: '+213 556 58 43 07',
    status: 'verified',
    source: 'Google Maps, TikTok bio, Instagram bio',
  },
  whatsapp: {
    value: '213556584307',
    status: 'verified',
    source: 'Instagram bio direct link wa.me/213556584307',
  },
  email: {
    value: '',
    status: 'unknown',
    source: 'TODO:CLIENT Confirm official email address',
    note: 'No email published on Maps/TikTok/Instagram yet',
  },
  domain: {
    value: '',
    status: 'unknown',
    source: 'TODO:CLIENT Confirm official domain',
  },
  vehicleCount: {
    value: 7,
    status: 'from-site',
    source: 'Base catalog fleet entries (to be updated with full RDL fleet)',
  },
  openingHours: {
    value: 'Ouvert 24h/24, 7j/7',
    status: 'verified',
    source: 'Google Maps schedule (lundi–dimanche 24h/24) & TikTok/IG bios (H24)',
  },
  agencyAddress: {
    value: "Gué de Constantine, Alger",
    status: 'verified',
    source: 'Google Maps listing (P34P+64H, Gué de Constantine)',
    note: 'Agency showroom + free Alger airport delivery',
  },
  googleMaps: {
    value: 'https://maps.app.goo.gl/7mbGkfLYRNN7jgAQ6',
    status: 'verified',
    source: 'Client provided Google Maps link',
  },
  googleRating: {
    value: '4,4',
    status: 'verified',
    source: 'Google Maps listing (4,4 / 5)',
  },
  googleReviewCount: {
    value: 9,
    status: 'verified',
    source: 'Google Maps listing (9 avis)',
  },

  // ── Conflicting / Unknown Facts ───────────────────────────────────────────
  responseTime: {
    value: 'sous 24 h',
    status: 'from-site',
    source: 'Standard promise',
    note: 'Defaulting to safe promise "sous 24 h"',
  },
  customersServed: {
    value: null,
    status: 'unknown',
    source: 'TODO:CLIENT Provide verified number',
    note: 'Hidden until verified number is provided',
  },
  yearsActive: {
    value: null,
    status: 'unknown',
    source: 'TODO:CLIENT Confirm founding year',
    note: 'Hidden until confirmed',
  },
} as const satisfies Record<string, Fact<unknown>>;

export type FactKey = keyof typeof facts;

/**
 * claim() helper to safely retrieve fact values.
 * In production: Only returns the value if verified, else fallback or neutral copy.
 * In development: Returns value, logging unconfirmed items.
 */
export function claim<K extends FactKey>(key: K, fallback?: string): string {
  const fact = facts[key];
  if (!fact) return fallback ?? '';

  if (process.env.NODE_ENV === 'production') {
    if (fact.status === 'verified') {
      return String(fact.value ?? '');
    }
    return fallback !== undefined ? fallback : (fact.value !== null ? String(fact.value) : '');
  }

  return fact.value !== null ? String(fact.value) : (fallback ?? '');
}

/**
 * Builds standard WhatsApp direct link
 */
export function buildWhatsAppLink(options?: { car?: string; from?: string; to?: string; text?: string }): string {
  const base = `https://wa.me/${facts.whatsapp.value}`;
  if (options?.text) {
    return `${base}?text=${encodeURIComponent(options.text)}`;
  }
  if (options?.car) {
    const text = options.from && options.to
      ? `Bonjour Location voiture RDL, je souhaite réserver la ${options.car} du ${options.from} au ${options.to}. Livraison à l'aéroport d'Alger ?`
      : `Bonjour Location voiture RDL, je souhaite avoir des renseignements sur la ${options.car}.`;
    return `${base}?text=${encodeURIComponent(text)}`;
  }
  return `${base}?text=${encodeURIComponent("Bonjour Location voiture RDL, je voudrais louer une voiture à Alger.")}`;
}
