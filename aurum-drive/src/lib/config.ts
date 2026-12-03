// ─── Location voiture RDL · Global Config ────────────────────────────────────
// One file to rule all brand-level constants.
// Swap the values here; nothing else needs to change.

export const BRAND = {
  name: "Location voiture RDL",
  tagline: "Livraison gratuite à l'aéroport · Ouvert 24h/24, 7j/7.",
  shortName: "RDL",
  phone: "0556 58 43 07",
  phoneAlt1: "",
  phoneAlt2: "",
  whatsapp: "213556584307",
  email: "",
  address: "Gué de Constantine, Alger · Livraison Aéroport d'Alger",
  hours: "24h/24, 7j/7",
  socialLinks: {
    tiktok: "https://www.tiktok.com/@location_voiture_rdl_dz",
    instagram: "https://www.instagram.com/location_voiture_rdl/",
    facebook: "https://www.facebook.com",
  },
  locale: "fr-DZ",
  currency: "DA",
  timezone: "Africa/Algiers",
  googleMaps: "https://maps.app.goo.gl/7mbGkfLYRNN7jgAQ6",
  googleReviews: "https://maps.app.goo.gl/7mbGkfLYRNN7jgAQ6",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51179.32261030744!2d3.0091378486328146!3d36.70556220000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fad0079786853%3A0x6b258bc6e12e593e!2sLocation%20voiture%20RDL!5e0!3m2!1sfr!2sdz!4v1796150526053!5m2!1sfr!2sdz",
} as const;

export const ROUTES = {
  home: "/",
  fleet: "/vehicules",
  vehicle: (slug: string) => `/vehicules/${slug}`,
  reserve: (id: number | string, pickupAt?: string, returnAt?: string) => {
    const base = `/reserver/modele/${id}`;
    const params = new URLSearchParams();
    if (pickupAt) params.set("pickup_at", pickupAt);
    if (returnAt) params.set("return_at", returnAt);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  },
  confirmation: (ref: string) => `/reserver/confirmation/${ref}`,
  services: "/services",
  about: "/a-propos",
  reviews: "/avis",
  faq: "/faq",
  contact: "/contact",
  legal: "/mentions-legales",
  conditions: "/conditions",
  privacy: "/confidentialite",
} as const;
