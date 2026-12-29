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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Inter and Plus Jakarta Sans.

## Environment Variables

The API routes in `app/api/` need these. Set them in Vercel under Settings → Environment Variables, or in `.env.local` for `npm run dev`, then redeploy:

- `SESSION_SECRET` — random secret used to sign login session tokens. Generate one with `openssl rand -hex 32`.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` — the admin login. The password must be at least 12 characters, or admin login stays disabled.
- `KV_REST_API_URL` and `KV_REST_API_TOKEN` — Redis storage for client accounts and website messages. Vercel sets these when you connect an Upstash Redis database from the project's Storage tab. `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work.
- `ANTHROPIC_API_KEY` — used by `/api/analyze` to generate reviews.

Admin login needs only the first three. Client logins, **Add Client** and the website forms also need Redis.

## Admin Role & Client Accounts

Signing in with `ADMIN_EMAIL` shows an admin dashboard with an **Add Client** button, which creates a hospital or carrier organization and its first user account. There are no built-in demo accounts.

- `POST /api/login` signs in an admin or client.
- `GET /api/clients` and `POST /api/clients` (admin only) list and create client accounts.
- `POST /api/clients/{id}/users` (admin only) adds another login to a client. Every login has its own email and password and shares the client's organization.
- `PATCH /api/clients/{id}/users` and `DELETE /api/clients/{id}/users` (admin only) reset a login's password or remove an additional user, named by `email` in the body. `DELETE /api/clients/{id}` removes a client and all its logins. Removed or reset logins can no longer generate reviews, even if they were signed in.
- `POST /api/contact` (public, rate limited) stores messages from the contact and Get Started forms. `GET /api/contact` (admin only) lists them; the admin dashboard shows them under **Website Messages**.
- `lib/readDocument.ts` reads PDF, Word (.docx) and text files for the review page in the browser, so the files are never uploaded. Scanned PDFs are not supported.
- `POST /api/analyze` (any signed-in user) generates a review.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
