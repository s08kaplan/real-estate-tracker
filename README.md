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

## Deploying on Render

- API: build `pnpm install && pnpm build`, start `pnpm start`.
- Web: build `pnpm install && pnpm build`, start `pnpm start` (nitro outputs `.output/server/index.mjs`).
- Safari blocks cross-site cookies. Put both on one parent domain (`app.example.com`, `api.example.com`)
  and set `COOKIE_DOMAIN=.example.com` on the API.

