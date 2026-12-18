import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { store } from "@/lib/store";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const desc =
  "Rasi Fancy is a premier fancy store in P N Pudur, Coimbatore on Marudhamalai Road — curated imitation jewellery, bangles, earrings, cosmetics, bridal accessories, and gifts. Open daily 10 AM to 10 PM.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF7F2",
};

export const metadata: Metadata = {
  metadataBase: new URL(store.siteUrl),
  title: "Rasi Fancy | Imitation Jewellery, Bangles & Bridal Accessories in Coimbatore",
  description: desc,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rasi Fancy — Coimbatore",
    description: desc,
    url: "/",
    type: "website",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary",
    title: "Rasi Fancy — Coimbatore",
    description: desc,
  },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: store.name,
  url: store.siteUrl,
  hasMap: store.mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2W9C+2G4, Marudhamalai Rd, Aishwarya Nagar",
    addressLocality: "P N Pudur, Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641041",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  ...(store.phone ? { telephone: store.phone } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen overflow-x-hidden bg-ivory text-charcoal antialiased selection:bg-gold/25 selection:text-plum">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-plum focus:text-white focus:rounded-lg focus:shadow-lg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
