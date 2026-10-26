import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { store } from "@/lib/store";
import Navbar from "@/components/Navbar";
import Experience from "@/components/Experience";
import MobileBar from "@/components/MobileBar";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});
const sans = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
});

const desc =
  "Rasi Fancy is a premier fancy store in P N Pudur, Coimbatore on Marudhamalai Road — handcrafted fashion jewellery, traditional bangles, hair accessories, gifts and everyday lifestyle favourites. Open daily 10 AM to 10 PM.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#12070A",
};

export const metadata: Metadata = {
  metadataBase: new URL(store.siteUrl),
  title: "Rasi Fancy | Fancy Store, Jewellery & Accessories in Coimbatore",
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
    <html lang="en" className={`${serif.variable} ${sans.variable} scroll-smooth`}>
      <body className="pb-20 md:pb-0 min-h-screen overflow-x-hidden bg-[#FBF6EC] text-[#2A2124] antialiased selection:bg-[#D6B06A] selection:text-[#0F080A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:p-3 focus:bg-wine focus:text-ivory focus:rounded-lg focus:shadow-xl"
        >
          Skip to content
        </a>
        <Experience>
          <Navbar />
          <main id="main" className="overflow-x-hidden">
            {children}
          </main>
          <MobileBar />
        </Experience>
      </body>
    </html>
  );
}
