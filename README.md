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
- `public/` — Character portraits (`astarion.png` + `public/images/*`) and class/subclass badges

## Local Development & Phone Testing

```bash
# Start local Vite dev server (live reload)
npm run dev

# Expose on your local Wi-Fi so both phones can open it right now:
npx vite --host
```

## Build for Cloudflare Pages

```bash
npm run build
```
Build output is written to `dist/` (static HTML/CSS/JS/images).
