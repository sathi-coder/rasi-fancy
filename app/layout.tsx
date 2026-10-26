import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { store } from "@/lib/store";
import Navbar from "@/components/Navbar";
import Experience from "@/components/Experience";
import MobileBar from "@/components/MobileBar";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-serif" });
const sans = Jost({ subsets: ["latin"], variable: "--font-sans" });
const desc = "Rasi Fancy is a fancy store in P N Pudur, Coimbatore on Marudhamalai Road — fashion accessories, gifts and everyday favourites. Open daily 10 AM to 10 PM.";
export const metadata: Metadata = {
  metadataBase: new URL(store.siteUrl),
  title: "Rasi Fancy | Fancy Store & Accessories, P N Pudur, Coimbatore",
  description: desc, alternates: { canonical: "/" },
  openGraph: { title: "Rasi Fancy — Coimbatore", description: desc, url: "/", type: "website", images: ["/images/logo.png"] },
  twitter: { card: "summary", title: "Rasi Fancy — Coimbatore", description: desc },
};
const ld = { "@context": "https://schema.org", "@type": "Store", name: store.name, url: store.siteUrl, hasMap: store.mapsUrl,
  address: { "@type": "PostalAddress", streetAddress: "2W9C+2G4, Marudhamalai Rd, Aishwarya Nagar", addressLocality: "P N Pudur, Coimbatore", addressRegion: "Tamil Nadu", postalCode: "641041", addressCountry: "IN" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "10:00", closes: "22:00" }],
  ...(store.phone ? { telephone: store.phone } : {}) };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${serif.variable} ${sans.variable}`}><body className="pb-16 md:pb-0">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-white">Skip to content</a>
    <Experience><Navbar /><main id="main">{children}</main><MobileBar /></Experience></body></html>);
}
