<!-- Last modified: 2026-05-03 22:05 IST -->

# Demat charges comparison (Next.js)

Production-oriented Next.js 15 rebuild of the prior Python tariff calculator—hybrid landing copy plus the live estimator on **`https://letsthinkwise.com/tools/demat-charges-comparison/`**.

## Prerequisites

- Node.js ≥ 18.18 / 20+
- NPM (ships with Node)
- VPS with Ubuntu 22.04+, NGINX reverse proxy termination, systemd or PM2

## Local scripts

Copy environment defaults if you customise paths:

```
cp .env.example .env.local
```

Commands:

```
npm install
npm run dev
```

Dev server listens at `http://localhost:3000/tools/demat-charges-comparison` because [`next.config.ts`](./next.config.ts) sets **`basePath: /tools/demat-charges-comparison`** (mirrors NGINX subdirectory hosting).

Production:

```
npm run build
npm start
```

Shortcut (build + production server in one command):

```
npm run build:start
```

If **`npm start`** errors with *Could not find a production build in the `.next` directory*, you skipped **`npm run build`** (or deleted `.next`). Run **`npm run build`** then **`npm start`** again.

`npm start` defaults to port `3000`. Override via `PORT=3005 npm start` or PM2 `env`.

For day-to-day coding without a separate build step, prefer **`npm run dev`** (development server, auto-rebuilds).

## Repo layout highlights

```
src/app/page.tsx               # SSR page + CSV load + structured data shells
src/lib/brokerage.ts           # Pure calculation parity with Python reference (see audit notes)
src/lib/parseBrokers.ts        # Replaceable CSV parser for future CMS/API ingestion
src/lib/types.ts               # Shared contracts between UI / math
src/components/*.tsx          # Presentational primitives (Hero, Filters, Tables, FAQs, CTAs…)
public/data/brokers_v3.csv     # Authoritative local tariff ledger (editable on VPS)
```

`src/site-config.ts` centralises **`NEXT_PUBLIC_APP_BASE_PATH`**, **`NEXT_PUBLIC_SITE_ORIGIN`**, canonical + OG URLs—keep `.env*` values synced with **`next.config.ts`**.

## Behaviour notes

| Feature | Behaviour |
| --- | --- |
| Ranking | Lowest **Annual total cost** wins (opening fee + statutory annual stack + AMC + API ×12 + MTF + call/trade × year). |
| Segments | Same eight composites as CSV columns; options legs use **`_per_order`**, remaining segments use pct + capped brokerage. |
| GST | Applies **18%** to brokerage + txn + sebi + DP component (parity with retired Python estimator). |
| Delivery DP debit | Mirrors reference tool: DP charge fires when sell turnover is greater than zero inside the delivery segment only. |

`src/app/page.tsx` declares **`dynamic = 'force-dynamic'`** so refreshing CSV on-disk without rebuilding the bundle still works after restarting Node (recommended for VPS editors).

### Manual review checklist before launch

1. Broker CSV columns — confirm AMC, pledge, MTF slabs, negotiated API waivers versus live circulars (especially intra-segment surcharge rounding).
2. Referral disclosures — regulator-friendly copy around `rel="nofollow sponsored"` buttons.
3. **WordPress coexistence** — ensure permalinks do not collide with NGINX-controlled `/tools/` subtree.
4. Legal — add “not investment advice” language and escalation links where editorial policy requires it.

## Hostinger VPS + PM2 deployment outline

Assume Ubuntu 22.04+, NGINX terminates TLS publicly, Express/PHP WordPress occupies default site, Next binds loopback-only.

### 1. Provision Node artefacts

```
sudo apt install -y git nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

Clone this folder on the VPS, install &amp; build:

```
cd /var/www/demat-charges-web
npm ci
npm run build
npm prune --omit=dev   # optional after build
```

Create `.env.production`:

```
NEXT_PUBLIC_APP_BASE_PATH=/tools/demat-charges-comparison
NEXT_PUBLIC_SITE_ORIGIN=https://letsthinkwise.com
PORT=3005
NODE_ENV=production
```

Verify locally on VPS:

```
PORT=3005 npm start
```

### 2. PM2 daemon

```
pm2 start npm --name demat-tools --cwd /var/www/demat-charges-web -- start
pm2 save
pm2 startup systemd -u ubuntu --hp /home/ubuntu   # substitute actual user/path
```

`pm2 status` confirms port binding (default **`next start`** obeys `PORT`).

### 3. NGINX reverse-proxy snippet

Expose only the subdirectory to Node; WordPress retains `/`.

```
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl http2;
    server_name letsthinkwise.com;
    ssl_certificate     /etc/letsencrypt/live/letsthinkwise.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/letsthinkwise.com/privkey.pem;

    # … existing PHP / WP root directives …

    location /tools/demat-charges-comparison/ {
        proxy_pass http://127.0.0.1:3005/tools/demat-charges-comparison/;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade           $http_upgrade;
        proxy_set_header Connection        $connection_upgrade;
    }
}
```

**Critical details**

| Concern | Mitigation |
| --- | --- |
| Trailing slashes | NGINX stanza keeps `/tools/demat-charges-comparison/` (with slash) so Next `basePath` assets resolve; add `location = /tools/demat-charges-comparison` with `return 301 https://$host/tools/demat-charges-comparison/;` if you must normalize slashless paths. |
| Compression | Optionally `gzip on;` excluding already-compressed CDN assets.
| Caching | `Cache-Control` for hashed `_next/static` handled by Next; configure higher TTL upstream if terminating TLS exclusively on VPS.
| Security headers | Extend NGINX (`X-Frame-Options`, CSP) based on editorial policy outside this README.

Reload NGINX after validation:

```
sudo nginx -t && sudo systemctl reload nginx
```

### 4. Updates & rollback

Deploy flow:

```
git pull
npm ci
npm run build
npm prune --omit=dev    # optional, after build trims dev tooling
pm2 reload demat-tools
```

Retain previous `/.next/` artifact by tagging release directories if rollback critical.

### 5. Operational monitoring

| Signal | Idea |
| --- | --- |
| App health | `pm2 logs demat-tools`, `journalctl`, optional `HEAD` uptime bot against canonical URL |
| Abuse | Restrict Node port firewall (`ufw deny 3005`, allow loopback-only) |

## Troubleshooting NGINX subdirectory issues

**Symptoms**

- Assets 404 `/tools/static/…` ⇒ `basePath` mismatch—align `.env` + `next.config.ts` + **`proxy_pass` suffix**.
- `_next/webpack-hmr` 404 ⇒ dev tooling blocked—expected in prod.
- Canonical duplicates ⇒ ensure **`metadata.alternates.canonical`** in `layout.tsx` uses absolute URL from **`SITE_CANONICAL`**.

---

Deployment verified locally when `npm install`, `npm run build`, and `npm start` succeed (Node toolchain required).
