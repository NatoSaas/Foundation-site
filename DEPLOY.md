# Deploy on Vercel

This is a Next.js App Router site. Import [NatoSaas/Foundation-site](https://github.com/NatoSaas/Foundation-site) into the Vercel team **Fully Automated** and deploy the `main` branch.

## Vercel project settings

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | `.` (repository root) |
| Install Command | `npm install` (Vercel default) |
| Build Command | `npm run build` (runs `next build`) |
| Output Directory | leave blank (Next.js default) |
| Node.js Version | 22.x |

No `vercel.json` is required. Content pages are statically generated HTML. Lead APIs and `/admin` run on the Node.js server.

## Environment variables

Set these on the Vercel project for Production and Preview.

| Name | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes, unless `POSTGRES_URL` is set | Postgres connection string. Neon from the Vercel Marketplace sets this automatically. |
| `POSTGRES_URL` | Yes, unless `DATABASE_URL` is set | Alternate Postgres URL. Used when `DATABASE_URL` is empty. |
| `LEADS_ADMIN_TOKEN` | Yes | Protects `/admin` and `/api/admin/export`. Use a long random value. |
| `LEAD_WEBHOOK_URL` | No | Optional `https` webhook. Each new lead is also posted here, for GoHighLevel or another system. |
| `DATABASE_URL_UNPOOLED` | No | Direct Neon URL. `npm run migrate` prefers this when present. |
| `POSTGRES_URL_NON_POOLING` | No | Alternate direct Postgres URL for `npm run migrate`. |

The app also accepts `POSTGRES_PRISMA_URL` if that is the only Postgres URL Neon provides.

On the first lead insert, lead list, or CSV export, the app creates the `leads` table if it does not already exist. You can also apply `migrations/001_init.sql` yourself:

```bash
npm run migrate
```

## After deploy

1. Open the Vercel URL and confirm the homepage, a city page, `robots.txt`, `sitemap.xml`, and `/llms.txt`.
2. Open `/admin` and sign in with `LEADS_ADMIN_TOKEN`.
3. Add `fixtexasfoundations.com` and `www.fixtexasfoundations.com` in the Vercel project Domains settings, then point DNS at the records Vercel shows.
