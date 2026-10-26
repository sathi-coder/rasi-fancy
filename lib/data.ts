// ===== EDIT CATEGORIES & PRODUCTS HERE =====
// All items are PLACEHOLDERS. Replace with real stock. Put photos in /public/images and set `image: "/images/x.jpg"`.
export type Product = { id: string; name: string; category: string; description: string; price?: string; image?: string; isNew?: boolean; isFeatured?: boolean; isOffer?: boolean };
export const categories = [
  { name: "Earrings", desc: "Studs, drops and everyday pairs" },
  { name: "Fancy Jewellery", desc: "Pieces for occasions and gifting" },
  { name: "Hair Accessories", desc: "Clips, bands and more" },
  { name: "Beauty Accessories", desc: "Little extras for your routine" },
  { name: "Fashion Accessories", desc: "Finishing touches for any outfit" },
  { name: "Gifts", desc: "Something thoughtful, ready to give" },
  { name: "Toys", desc: "Fun finds for little ones" },
  { name: "Lifestyle", desc: "Everyday favourites" },
]; // [CONFIRM WITH OWNER which categories are stocked]
export const products: Product[] = [
  { id: "p1", name: "Featured Earring Collection [SAMPLE]", category: "Earrings", description: "Replace with a real product", isFeatured: true, isNew: true },
  { id: "p2", name: "Elegant Fashion Accessory [SAMPLE]", category: "Fashion Accessories", description: "Replace with a real product", isFeatured: true },
  { id: "p3", name: "Gift Collection [SAMPLE]", category: "Gifts", description: "Replace with a real product", isFeatured: true, isOffer: true },
  { id: "p4", name: "Hair Accessory Pick [SAMPLE]", category: "Hair Accessories", description: "Replace with a real product", isFeatured: true, isNew: true },
];
export const offers = ["New Collections", "Seasonal Picks", "Gift Ideas", "Special Finds"]; // [EDIT offers]
