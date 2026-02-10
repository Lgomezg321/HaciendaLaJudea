import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hacienda La Judea | Genética que Produce",
  description: "Más de 60 años de tradición en genética Gyr, Girolando y Brahman. Biotecnología y rusticidad en Cartago, Valle.",
  openGraph: {
    title: "Hacienda La Judea - Genética Bovina de Élite",
    description: "Líderes en producción de leche en el trópico. Conoce nuestra genética Gyr, Girolando y Brahman.",
    siteName: "Hacienda La Judea",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hacienda La Judea",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AgriculturalBusiness",
    "name": "Hacienda La Judea",
    "image": "https://haciendalajudea.com/hero-main.jpg", // Placeholder URL, update in prod
    "description": "Genéticamente más lechera. 60 años de tradición en genética Gyr, Girolando y Brahman.",
    "slogan": "Genéticamente más lechera",
    "foundingDate": "1964",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Córdoba",
      "addressCountry": "CO"
    },
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Genética Girolando F1",
          "description": "La reina del trópico. Cruce de alta precisión para máxima producción de leche.",
          "category": "Ganado Bovino"
        }
      }
    ]
  };

  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
