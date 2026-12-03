import type { Metadata, Viewport } from "next";
import {
  Newsreader,
  Hanken_Grotesk,
  Instrument_Serif,
  Instrument_Sans,
  Sora,
} from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/config";
import { SmoothScroll } from "@/components/smooth-scroll/SmoothScroll";
import { HomeAwareHeader } from "@/components/navigation/HomeAwareHeader";
import { Footer } from "@/components/navigation/Footer";
import { SkipLink } from "@/components/common/SkipLink";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ScrollPopObserver } from "@/components/motion/ScrollPopObserver";

/**
 * TYPE DUEL — Phase 2.2
 * Candidate A: Newsreader + Hanken Grotesk (editorial, calm, serious)
 * Candidate B: Instrument Serif + Instrument Sans (elegant, condensed, modern)
 *
 * Active: Candidate B. To switch to A, change ACTIVE_DISPLAY / ACTIVE_BODY.
 * Banned: Cormorant Garamond, Inter, Poppins, DM Sans, Space Grotesk,
 *         Playfair, Montserrat, Roboto, Plus Jakarta Sans.
 */

// ── Candidate A ─────────────────────────────────────────────────────────────
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// ── Candidate B ─────────────────────────────────────────────────────────────
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

// ── Sora (from realfurniture reference) ─────────────────────────────────────
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

// ── Active selection (swap here to change the whole site) ────────────────────
// "B" → Instrument Serif (display) + Instrument Sans (body)
// "A" → Newsreader (display) + Hanken Grotesk (body)
const ACTIVE: "A" | "B" = "B";

const fontVars =
  ACTIVE === "B"
    ? `${instrumentSerif.variable} ${instrumentSans.variable}`
    : `${newsreader.variable} ${hanken.variable}`;

// Also load both so /lab/type can render the full comparison
const allFontVars = `${newsreader.variable} ${hanken.variable} ${instrumentSerif.variable} ${instrumentSans.variable} ${sora.variable}`;

export const viewport: Viewport = {
  themeColor: "#FC0001",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: `Location voiture RDL | Location de voitures Alger & Aéroport 24h/24`,
    template: `%s | Location voiture RDL`,
  },
  description:
    "Location de voitures récentes à Alger (Gué de Constantine) avec Location voiture RDL. Livraison gratuite à l'Aéroport Houari Boumediene d'Alger 24h/24 et 7j/7. Sans paiement en ligne.",
  keywords: [
    "location voiture rdl",
    "location voiture alger",
    "location voiture aeroport alger",
    "location voiture gue de constantine",
    "location voiture h24 alger",
    "location voiture houari boumediene",
    "rdl location voiture dz",
  ],
  authors: [{ name: "Location voiture RDL" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Location voiture RDL",
  },
  openGraph: {
    title: `Location voiture RDL | Location de voitures Alger & Aéroport 24h/24`,
    description:
      "Véhicules récents livrés gratuitement à l'Aéroport d'Alger. Agence à Gué de Constantine ouverte 24h/24 et 7j/7.",
    siteName: "Location voiture RDL",
    locale: "fr_DZ",
    type: "website",
    images: [
      {
        url: "/images/hero-fleet-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Location voiture RDL — Location de voitures à Alger et Aéroport Houari Boumediene",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Location voiture RDL | Location de voitures Alger & Aéroport 24h/24`,
    description: "Livraison et retour gratuits à l'aéroport d'Alger. Ouvert 24h/24, 7j/7.",
    images: ["/images/hero-fleet-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${allFontVars}`}>
      <head>
        {/* Favicon & Touch Icons for all platforms */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="preload" as="image" href="/images/hero-rdl-poster.jpg" fetchPriority="high" />
        <meta name="apple-mobile-web-app-title" content="Location voiture RDL" />
        <meta name="application-name" content="Location voiture RDL" />
        <meta name="msapplication-TileColor" content="#FC0001" />
        <meta name="theme-color" content="#FC0001" />

        {/*
          Use Instrument Sans for both display and body for the clean,
          modern, bold Rentgo aesthetic.
        */}
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--font-display:var(--font-instrument-sans);--font-body:var(--font-instrument-sans);}`,
          }}
        />

        {/* Prevent accidental pinch-zoom and gesture wobbles on mobile */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                document.addEventListener('gesturestart', function(e) { e.preventDefault(); }, { passive: false });
                document.addEventListener('gesturechange', function(e) { e.preventDefault(); }, { passive: false });
                document.addEventListener('gestureend', function(e) { e.preventDefault(); }, { passive: false });
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <SkipLink />
        <SmoothScroll>
          <HomeAwareHeader />
          {/* div wrapper — pages each declare their own <main id="main"> */}
          <div className="flex-1 w-full">{children}</div>
          <Footer />
          <WhatsAppButton />
          <ScrollPopObserver />
        </SmoothScroll>
      </body>
    </html>
  );
}
