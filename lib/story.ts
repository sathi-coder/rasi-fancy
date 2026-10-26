// ===== EDIT: real jewellery/product photography for the image-driven scroll story =====
// Each entry is a pinned section (components/ImageStory.tsx). Put photos in
// public/images/story/ and set `image`; until then SafeImg shows an [ADD PHOTO] slot
// so nothing looks broken. `image` = main subject, `bg` = a blurred/darker background
// layer for parallax (can reuse the same photo), `fg` = optional foreground detail crop.
export type StoryScene = { id: string; eyebrow: string; headline: string; image?: string; bg?: string; fg?: string; transition: "zoom" | "slide" | "reveal" | "depth" };
export const storyScenes: StoryScene[] = [
  { id: "jewellery", eyebrow: "01", headline: "Every detail matters.", image: "/images/story/jewellery.jpg", bg: "/images/story/jewellery-bg.jpg", transition: "zoom" },
  { id: "earrings", eyebrow: "02", headline: "Make an entrance.", image: "/images/story/earrings.jpg", fg: "/images/story/earrings-detail.jpg", transition: "slide" },
  { id: "bangles", eyebrow: "03", headline: "Add a little something.", image: "/images/story/bangles.jpg", bg: "/images/story/bangles-bg.jpg", transition: "reveal" },
  { id: "gifts", eyebrow: "04", headline: "Find something special.", image: "/images/story/gifts.jpg", transition: "depth" },
];
// Editorial gallery for Section 5. Give each a different feel via `transition`.
export const galleryScenes: StoryScene[] = [
  { id: "g1", eyebrow: "", headline: "Discover your style.", image: "/images/story/gallery-1.jpg", transition: "zoom" },
  { id: "g2", eyebrow: "", headline: "", image: "/images/story/gallery-2.jpg", transition: "slide" },
  { id: "g3", eyebrow: "", headline: "", image: "/images/story/gallery-3.jpg", transition: "reveal" },
  { id: "g4", eyebrow: "", headline: "", image: "/images/story/gallery-4.jpg", transition: "depth" },
];
