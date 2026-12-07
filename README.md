# BG3 Co-Op Party Guide & Memory Hub

Mobile-first Baldur's Gate 3 co-op reference guide and permanent Markdown build memory for our 4-person party:
- **Paladin (You):** Half-Orc Oath of Vengeance Paladin 11 / Hexblade Warlock 1 (*Hexadin 11/1*)
- **Sorceress (Partner):** Pure 12 Draconic Bloodline (Red/Gold Fire) Sorcerer
- **Astarion:** Gloom Stalker Ranger 5 / Thief Rogue 5 / Fighter 2 (*Dual Hand Crossbows + Stat-Stick Daggers*)
- **Lae'zel:** Pure 12 Battle Master Fighter (*3-Attack Greatsword Blender*)

## Folder Structure

- `memory/` — Permanent Markdown build & play guides:
  - [`memory/PARTY_OVERVIEW.md`](./memory/PARTY_OVERVIEW.md) — Whole-party morning routine, boss synergy combos, and zero-overlap gear matrix
  - [`memory/paladin-hexadin.md`](./memory/paladin-hexadin.md) — Half-Orc Hexadin 11/1 full reference
  - [`memory/sorcerer-draconic-fire.md`](./memory/sorcerer-draconic-fire.md) — Draconic Fire 12 Sorceress full reference
  - [`memory/astarion-gloom-thief-fighter.md`](./memory/astarion-gloom-thief-fighter.md) — Astarion 5/5/2 Dual Crossbows full reference
  - [`memory/laezel-battlemaster.md`](./memory/laezel-battlemaster.md) — Lae'zel Pure 12 Battle Master full reference
- `index.html`, `src/main.js`, `src/data.js`, `src/style.css` — Mobile-first interactive guide web app
- `public/` — Shipped assets:
  - `favicon.ico`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` (Astarion face crop)
  - `images/thumbs/*` — 240px portraits and 96px badges used by the UI
  - `images/watermark-*.webp` — downscaled, flattened background watermarks
  - `_headers`, `robots.txt`
- `source-images/` — Full-size masters (not deployed). Regenerate the variants from here with ImageMagick/cwebp.
- `scripts/publish.mjs` — Cloudflare Pages build/deploy/check CLI
- `vite.config.js` — builds to `dist/`

## Local Development & Phone Testing

```bash
# Start local Vite dev server (live reload)
npm run dev

# Expose on your local Wi-Fi so both phones can open it:
npm run dev:host
```

`dev:host` prints a `Network:` address (e.g. `http://192.168.1.42:5173`). Both phones must be on the same Wi-Fi.

## Deployment (Cloudflare Pages)

Static site, no backend, no CI. Built locally and uploaded with the pinned local `wrangler`.

### One-time setup

1. Copy the env template and fill it in:

   ```bash
   cp .env.example .env
   ```

   | Key | Where it comes from |
   |---|---|
   | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → account home → Workers & Pages overview |
   | `CLOUDFLARE_API_TOKEN` | My Profile → API Tokens → Create Token → Custom token |
   | `PAGES_PROJECT` | Any name; becomes `https://<name>.pages.dev` |

2. Token permissions: **Account → Cloudflare Pages → Edit**, scoped to that one account. Nothing else is needed.
3. `.env` is gitignored. Never commit the token.

### Commands

```bash
npm run cf:check          # read-only: token, account, project
npm run cf:check:create   # same, creating the project if it doesn't exist
npm run publish           # build dist/ and upload it
npm run publish -- --no-deploy   # build only, upload nothing
```

`publish` prints the stable `https://<project>.pages.dev` URL plus the immutable per-deployment URL when they differ. The first deploy creates the `main` production alias.

### Notes

- **The site is public.** `*.pages.dev` is reachable by anyone with the URL. `public/robots.txt` and `public/_headers` (`X-Robots-Tag: noindex, nofollow`) keep it out of search engines, and the project name is deliberately unguessable. That is obscurity, not authentication — treat anything in the static build as public.
- **Character art is Larian's.** Portraits come from bg3.wiki. Keep the site as a private link between the two of you rather than something you publish widely.
- **No runtime data.** Nothing is generated at publish time, so the order is simply build → upload. `emptyOutDir` wipes `dist/` on every build, which is safe here.
- **Caching.** `public/_headers` marks `/assets/*` immutable (Vite hashes filenames) and forces revalidation of `/` and `/index.html`, so a new deploy is picked up immediately.
- **Wrangler is pinned** to `4.160.1` and always invoked from `node_modules/.bin/`. An `overrides` entry pins `ws` to `8.23.1` to clear a dev-only advisory in wrangler's dependency tree.
