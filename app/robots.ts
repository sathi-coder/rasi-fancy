import { store } from "@/lib/store";
export default function robots() { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${store.siteUrl}/sitemap.xml` }; }
