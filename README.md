# NexPort

**NexPort** is an iOS file-transfer client that puts your NAS and servers in the Files app — WebDAV and SFTP in Browse, plus FTP/FTPS/SMB/NFS/SSH/S3 in-app. No account, no telemetry; credentials stay in the iOS Keychain.

- **Live site:** [https://jtapia.dev/nexport/](https://jtapia.dev/nexport/)
- **App Store:** Coming soon
- **Support:** [Help Center](https://jtapia.dev/nexport/support/) · [support@jtapia.dev](mailto:support@jtapia.dev)

This repository is the **marketing website** (static Next.js site + Cloudflare Worker). The iOS app source lives elsewhere.

---

## What NexPort does

NexPort connects your iPhone or iPad to servers over SFTP, FTP, explicit FTPS, SMB, WebDAV, NFS, SSH, and S3-compatible storage. Turn on **Show in Files** for a WebDAV or SFTP connection and it appears under **Files → Browse → NexPort**, usable from Mail, Pages, and any app that reads from Files.

**Highlights**

- **Your NAS in Files** — WebDAV & SFTP as a File Provider (≤100 MB in Files; larger downloads hand off to NexPort).
- **Every protocol** — SFTP, FTP, FTPS, SMB, WebDAV, NFS, SSH, S3, in one connection manager.
- **Guided setup** — Synology, QNAP, TrueNAS, Nextcloud, Mac Remote Login / File Sharing, plus Find Devices on Wi‑Fi.
- **Secure by default** — host-key verification (TOFU), strict TLS for FTPS, credentials in the Keychain; cleartext protocols marked and confirmed.
- **Transfers** — multi-select with progress, retry, and conflict handling.
- **Photo Backup** — camera roll to a saved server, month by month.
- **SSH terminal** — interactive shell with ANSI colors, Ctrl/Tab/arrows, copy/paste, reconnect.

---

## Pricing

| Tier | Price | Includes |
|------|-------|----------|
| **Free** | $0 | Up to 3 saved connections; every feature. |
| **Pro** | **$29.99** one-time | Unlimited saved connections. |

NexPort Pro is a one-time non-consumable App Store in-app purchase — no subscription, no account. Restore Purchase lives in Settings.

---

## Legal & policies

| Document | URL |
|----------|-----|
| Privacy Policy | https://jtapia.dev/nexport/privacy/ |
| Terms of Use | https://jtapia.dev/nexport/terms/ |
| Support | https://jtapia.dev/nexport/support/ |

---

## Marketing site — development

### Tech stack

- **Framework:** Next.js 16 (App Router, static export)
- **UI:** React 19, Tailwind CSS 4, Framer Motion
- **Hosting:** Cloudflare Worker `nexport-web` at `jtapia.dev/nexport`

### Prerequisites

- Node.js 20+
- pnpm 11+ (`corepack enable`)

### Commands

```bash
pnpm install
pnpm dev            # http://localhost:3000/nexport
pnpm build          # static export → out/
pnpm lint
pnpm deploy         # pnpm build && wrangler deploy
```

Local Worker + assets:

```bash
pnpm wrangler dev   # http://localhost:8787/nexport/
```

### Subpath hosting

The apex `jtapia.dev` is served by a separate Worker (`jtapia-dev`). NexPort uses `basePath: "/nexport"` in `next.config.ts`; the Worker strips that prefix when serving the flat `./out` export.

Routes in `wrangler.toml`:

| Route | Zone |
|-------|------|
| `jtapia.dev/nexport/*` | `jtapia.dev` |
| `jtapia.dev/nexport` | `jtapia.dev` |

Public assets in `public/` must use the `asset()` helper in `src/lib/asset.ts` — static export does not prefix those paths with `basePath`.

Site-wide URLs and support email live in `src/lib/site.ts`. **The App Store link is `APP_STORE_URL` there** — it is `null` until the app ships, which makes the store badge render an inert "Coming to the App Store" state everywhere. Set it to the full `apps.apple.com` URL to make every badge a live link; no other file needs to change.

### Project layout

```
src/
├── app/                 # Pages: home, privacy, terms, support, not-found
├── components/          # Marketing sections (Hero, Features, Pricing, …)
├── context/             # Theme (light/dark)
└── lib/
    ├── asset.ts         # /nexport prefix for public assets
    └── site.ts          # Canonical paths, SITE_ORIGIN, APP_STORE_URL
worker/index.ts          # Subpath strip, trailing-slash redirects
wrangler.toml            # Worker name, assets, routes
```

Screenshots in `public/shots/` are the App Store iPhone screenshots exported to WebP.

---

## License

Private.
