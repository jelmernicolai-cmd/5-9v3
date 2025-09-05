# PharmaGtN (Static Site, Next.js 14)
**API uitgesteld** (geen `/app/api/*`). Dit is een deploy‑zekere, statische foundation met:
- Responsive navigatie
- SEO (metadata + JSON‑LD), `robots.txt`, `sitemap.xml`
- Pagina's: Home, Features, Prijzen, Templates, Over ons, Contact
- **Login/Portal placeholders** (klaar voor activatie zodra API wordt toegevoegd)
- ESLint **8.57** pinned (voorkomt Vercel `ERESOLVE`)

## Start
```bash
npm i
cp .env.example .env
npm run dev
```

## Env
- `NEXT_PUBLIC_SITE_URL` — bv. `http://localhost:3000` of je productie‑URL.

## Deploy (Vercel)
- Importeer repo → geen extra instellingen nodig.
- Zet `NEXT_PUBLIC_SITE_URL` in Production/Preview env vars.
