// ===== EDIT STORE DETAILS HERE =====
export const store = {
  name: "Rasi Fancy",
  address: ["2W9C+2G4, Marudhamalai Rd", "Aishwarya Nagar", "P N Pudur", "Coimbatore", "Tamil Nadu 641041"],
  hours: "Every day, 10:00 AM – 10:00 PM",
  phone: "",      // [ADD STORE PHONE NUMBER] e.g. "+919XXXXXXXXX"
  whatsapp: "",   // [ADD WHATSAPP NUMBER] digits with country code, e.g. "919XXXXXXXXX"
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Rasi Fancy, 2W9C+2G4, Marudhamalai Rd, Aishwarya Nagar, P N Pudur, Coimbatore 641041"),
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
