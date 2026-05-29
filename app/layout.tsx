import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta", display: "swap" });

const BASE_URL = "https://abracadabra-improved.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: "Abracadabra Pizzaria | Desde 1992 — Nova Iguaçu, RJ", template: "%s | Abracadabra Pizzaria" },
  description: "A mais tradicional pizzaria de Nova Iguaçu desde 1992. Pizzas artesanais, almoço executivo, delivery e shows ao vivo. Rua Sebastião Herculano de Matos, 193.",
  keywords: ["pizzaria","pizza","Nova Iguaçu","almoço executivo","delivery","bar","show ao vivo","desde 1992","restaurante"],
  alternates: { canonical: BASE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website", locale: "pt_BR", url: BASE_URL, siteName: "Abracadabra Pizzaria",
    title: "Abracadabra Pizzaria | Desde 1992 — Nova Iguaçu",
    description: "A mais tradicional pizzaria de Nova Iguaçu desde 1992. Pizzas, almoço executivo, delivery e shows.",
    images: [{ url: "/images/insta-post-4.jpg", width: 1080, height: 1080, alt: "Abracadabra Pizzaria" }],
  },
  twitter: { card: "summary_large_image", title: "Abracadabra Pizzaria", description: "Desde 1992 em Nova Iguaçu." },
};

function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${BASE_URL}/#restaurant`,
        "name": "Abracadabra Pizzaria",
        "description": "A mais tradicional pizzaria de Nova Iguaçu, RJ. Desde 1992.",
        "url": BASE_URL,
        "telephone": "+55 21 97018-8339",
        "priceRange": "R$",
        "servesCuisine": ["Pizza", "Almoço Executivo", "Bar"],
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.5", "reviewCount": "50" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Rua Sebastião Herculano de Matos, 193",
          "addressLocality": "Nova Iguaçu",
          "addressRegion": "RJ",
          "addressCountry": "BR",
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "-22.7626392", "longitude": "-43.4481032" },
        "openingHoursSpecification": [
          { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "11:30", "closes": "16:00", "name": "Almoço Executivo" },
          { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "17:00", "closes": "23:59" },
        ],
        "sameAs": ["https://www.instagram.com/abracadabra_oficiall/"],
      },
      { "@type": "WebSite", "@id": `${BASE_URL}/#website`, "url": BASE_URL, "name": "Abracadabra Pizzaria", "inLanguage": "pt-BR" },
    ],
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />
      </head>
      <body className={`${font.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd()) }} />
        {children}
      </body>
    </html>
  );
}
