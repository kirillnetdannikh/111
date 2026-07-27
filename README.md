# VibeCode API Integration

A minimal Node.js/TypeScript client for the VibeCode (Bitrix24) API.

## Setup

```bash
npm install
cp .env.example .env
# edit .env and set VIBECODE_API_KEY
```

## Usage

```bash
npm run dev     # run src/index.ts directly via tsx
npm run build   # compile to dist/
npm start        # run compiled output
```

`src/index.ts` calls `GET /v1/me` and prints the authenticated account.

## Client

```ts
import { VibecodeClient } from "./src/client.js";

const client = new VibecodeClient({ apiKey: process.env.VIBECODE_API_KEY! });
const me = await client.getMe();
```

`VibecodeClient` sends `Authorization: Bearer <apiKey>` on every request against
`https://vibecode.bitrix24.tech/v1` (overridable via `VIBECODE_BASE_URL` / the
`baseUrl` option).

## Known limitation

The exact auth scheme expected by `vibecode.bitrix24.tech` has **not been
verified against the live API** — outbound network access to that host was
blocked in the sandbox this was built in. If `getMe()` returns a 401/403,
check the VibeCode docs at https://vibecode.bitrix24.tech/v1/me for the
correct header name/scheme and adjust `client.ts` accordingly.
