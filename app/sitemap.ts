import { store } from "@/lib/store";
export default function sitemap() { return [{ url: store.siteUrl, lastModified: new Date() }]; }
