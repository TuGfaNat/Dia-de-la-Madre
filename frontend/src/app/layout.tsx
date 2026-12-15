import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  BRAND_DESCRIPTION,
  BRAND_NAME,
  BRAND_SAME_AS,
  SITE_URL,
  SOCIAL_PROFILES,
} from "../lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "🐾 Shiro Neko Lab | Regalos de Autor & Colecciones por Temporada",
  description: BRAND_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "IQz3kSjKyEJFeAKtSa_HUFVuN1g49WF51vEQM5wGw3s",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: [
    "Shiro Neko",
    "Shiro Neko Lab",
    "Shiro Neko Lab 3D",
    "impresión 3D La Paz",
    "impresión 3D Bolivia",
    "La Paz Bolivia",
    "envíos a toda Bolivia",
    "regalos personalizados La Paz",
    "cajas de regalo personalizadas",
    "papelería artesanal",
    "detalles de autor",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "🐾 Shiro Neko Lab | Regalos & Detalles Únicos en 3D",
    description:
      "Boutique artesanal de regalos, impresión 3D y cajas personalizadas desde La Paz, Bolivia. ¡Hacemos envíos a toda Bolivia!",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "es_BO",
    type: "website",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 558,
        alt: "Shiro Neko Lab — Regalos de Autor e Impresión 3D en La Paz, Bolivia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "🐾 Shiro Neko Lab | Regalos & Detalles Únicos en 3D",
    description:
      "Boutique artesanal de regalos, impresión 3D y cajas personalizadas desde La Paz, Bolivia. Envíos a toda Bolivia.",
    images: ["/logo.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      alternateName: ["Shiro Neko Lab 3D", "Shiro Neko"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.jpg`,
      image: `${SITE_URL}/logo.jpg`,
      description: BRAND_DESCRIPTION,
      telephone: `+${SOCIAL_PROFILES.whatsappNumber.replace(/^\+/, "")}`,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "La Paz",
        addressRegion: "La Paz",
        addressCountry: "BO",
      },
      areaServed: {
        "@type": "Country",
        name: "Bolivia",
      },
      sameAs: BRAND_SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND_NAME,
      description: BRAND_DESCRIPTION,
      inLanguage: "es-BO",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${plusJakarta.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-rose-bg text-rose-fg font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
