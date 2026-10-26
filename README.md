# Rasi Fancy
`npm install && npm run dev` → http://localhost:3000
- Store info/phone/WhatsApp/maps: `lib/store.ts`
- Products & categories: `lib/data.ts` (photos in `public/images/`)
- WebGL quality per device: `lib/perf.ts`. Hero scene: `components/webgl/HeroWorld.tsx`. Collection photos (4:5): set `image` on items in `lib/data.ts`.
- Google Map embed: copy `.env.example` to `.env.local`, add key (optional)
- Deploy: push to GitHub → import on vercel.com → add env vars → Deploy. Domain: Vercel Project → Settings → Domains.
- Update: edit files, push; Vercel redeploys automatically.
