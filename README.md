This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Environment Variables

The Netlify functions in `netlify/functions/` require these to be set (in the Netlify dashboard, or a local `.env` for `netlify dev`):

- `SESSION_SECRET` — random secret used to sign login session tokens. Generate one with `openssl rand -hex 32`.
- `ANTHROPIC_API_KEY` — used by `netlify/functions/analyze.mjs` to call the Claude API for review generation.

Without `SESSION_SECRET`, `/login`, `/analyze`, and the admin endpoints all return `500`. Without `ANTHROPIC_API_KEY`, `/analyze` returns `500`.

## Admin Role & Client Accounts

Logging in as `admin@demo.com` (see Demo Credentials on the login page) shows an admin dashboard with an **Add Client** button for provisioning new hospital/carrier client organizations and their first user account.

- `netlify/functions/admin-add-client.mjs` (POST, admin-only) creates a client org + user.
- `netlify/functions/admin-list-clients.mjs` (GET, admin-only) lists client orgs added so far.
- New client accounts (and the demo accounts remain unchanged) are persisted in [Netlify Blobs](https://docs.netlify.com/blobs/overview/) via `netlify/functions/_store.mjs`. Netlify Blobs works automatically once deployed on Netlify — no extra credentials needed. To exercise these endpoints locally you need `netlify dev` (plain `next dev` has no Blobs context, so `/admin-add-client` and `/admin-list-clients` will 500 under it, same as `/login`/`/analyze` without `SESSION_SECRET`).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
