# Fix Texas Foundations

Lead-generation site for [fixtexasfoundations.com](https://fixtexasfoundations.com). The site matches Texas homeowners with local foundation repair contractors. It is not a contractor.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without `DATABASE_URL`, leads are stored in local PGlite under `.pglite/`.

## Leads

Homeowner, contractor, and contact submissions are stored in Postgres with a timestamp, page URL, city slug when present, and consent text version.

- `/admin` lists recent requests and links to a CSV export.
- On the published app, `/admin` requires the `LEADS_ADMIN_TOKEN` secret.
- Set `LEAD_WEBHOOK_URL` to an `https` webhook if each new lead should also be posted to GoHighLevel or another system. The site works when that secret is unset.

## Build

```bash
npm run build
```

The build generates static HTML for content pages and runs database migrations when `DATABASE_URL` is set.

## Images

Photo sources and licenses are listed in [IMAGE_CREDITS.md](IMAGE_CREDITS.md). Site photos are illustrative and are not pictures of repairs performed by this service.
