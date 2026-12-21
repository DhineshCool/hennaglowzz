# HennaGlowzz by Angelin

Modern, fast, and responsive React + Vite + TypeScript + Tailwind CSS website featuring a **dark greenish botanical & antique gold** palette, real portfolio photography, a persistent Lookbook Moodboard, an interactive 48-hour stain progression guide, an inquiry-based package customizer (no hardcoded prices), and WhatsApp/email booking.

## Quick Customization & Environment Variables
Personal contact details are **never stored in Git**. Copy `.env.example` to `.env` locally:

```env
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
VITE_CONTACT_EMAIL=your-email@example.com
```

Edit [`src/config/siteConfig.ts`](src/config/siteConfig.ts) to update brand text, `instagramHandle`, `instagramUrl`, `bookingYear`, or `locationHint`.

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Build & Verify
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, click **Add New → Project** and select `DhineshCool/hennaglowzz`.
3. Under **Environment Variables**, add:
   - `VITE_WHATSAPP_NUMBER` (international format without `+`)
   - `VITE_CONTACT_EMAIL`
4. Leave **Root Directory** as `./` (Vercel automatically detects Vite from `vercel.json`).
5. Click **Deploy**.
