# Estate Tracker

Real estate tracking app. Express + TypeScript + MongoDB API, TanStack Start frontend.

## Run it

```bash
# API
cd server && cp .env.example .env     # set MONGODB_URI and JWT_SECRET (32+ chars)
pnpm install && pnpm dev              # http://localhost:4000

# Web
cd client && cp .env.example .env     # VITE_API_URL, optional VITE_GOOGLE_CLIENT_ID
pnpm install && pnpm dev              # http://localhost:3000
```

Google login: create an OAuth Web client in Google Cloud, add `http://localhost:3000` as an authorized
JavaScript origin, and put the same client ID in `server/.env` (`GOOGLE_CLIENT_ID`) and `client/.env`
(`VITE_GOOGLE_CLIENT_ID`). Without it the Google button is hidden and email login still works.

## Decisions

- **Own auth instead of Clerk.** You asked for JWT in an httpOnly cookie, so Clerk would mean two session
  systems. Google sign-in uses Google Identity Services: the browser gets an ID token, the API verifies it
  and writes the same cookie as email login. Users always live in your `users` collection.
- **Signed-in area is client-rendered** (`ssr: false` on `_app`). The cookie belongs to the API origin, so the
  Start server can't see it during SSR. Login and register still server-render.
- **CSRF**: non-GET API calls need `X-Requested-With: fetch`. That forces a CORS preflight, which only
  `CLIENT_URL` passes.
- **Multi-user data**: every record has an `owner`; every query filters by it.
- **TanStack Table is pinned to v8**; v9 changed its API.
- **Images** are saved to `server/uploads`. Render's disk is wiped on deploy, so attach a Render disk or move
  `middleware/upload.ts` to S3/Cloudinary before going live.

## Deploying on Render

- API: build `pnpm install && pnpm build`, start `pnpm start`.
- Web: build `pnpm install && pnpm build`, start `pnpm start` (nitro outputs `.output/server/index.mjs`).
- Safari blocks cross-site cookies. Put both on one parent domain (`app.example.com`, `api.example.com`)
  and set `COOKIE_DOMAIN=.example.com` on the API.

## Not yet runtime-tested

Both projects typecheck and build, and the built web server renders the login page. The API was not run
against a live MongoDB in the environment it was written in, so do a first pass: register, log in,
create a property with photos, link a buyer and seller.
