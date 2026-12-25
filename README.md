# Amar Medical Agency: Doctors, OPD & Healthcare Information

Hindi-first, mobile-first static website for Amar Medical Agency, College Tiraha, Barhalganj (Gorakhpur), and Dr. Avinash Singh's orthopaedic OPDs.
Built with Astro (static output, no client JavaScript), to be deployed on Cloudflare Pages. **Not deployed yet.**

- Project brief: `Amar_Medical_Agency_Claude_Handoff.md` (kept by the owner)
- Discovery & design proposal: `docs/discovery-proposal.md`
- Doctor CV extraction: `docs/doctor-profile-extraction.md`
- Review screenshots: `docs/review/`

## Run locally
```bash
npm ci
npm run dev            # http://localhost:4321
npm run build          # builds dist/ (fails if content does not match the schema)
npm run check          # TypeScript / Astro check
```

## Quality checks (run after `npm run build`)
```bash
npx astro preview &            # serves dist/ on :4321
npm run check:site             # links, one H1, unique titles, canonical, sitemap ↔ noindex
npm run check:a11y             # axe WCAG 2.2 AA on every page at 360px and 1280px
npm run check:journeys         # patient journeys with JavaScript disabled
npm run preview:file           # one offline HTML with every page: docs/review/site-preview.html
```

## Editing content (no code changes needed)
| What | File |
|---|---|
| Phone, address, shop hours | `src/data/site.ts` |
| Doctor profile | `src/content/doctors/<slug>.md` |
| OPD day / time / venue | `src/content/opd/<doctor>-<place>.yaml` (update `confirmedOn` every time you re-check) |
| Symptom-finder text | `src/data/regions.ts` |

### Adding the doctor's photo
1. Put the photo at `src/assets/doctors/dr-avinash-singh.jpg` (square, at least 600×600).
2. In `src/content/doctors/dr-avinash-singh.md` set `photo: "../../assets/doctors/dr-avinash-singh.jpg"` and `photoConsentOn: <date permission was given>`.
3. Astro will make resized WebP/AVIF versions automatically.

### Publishing rules built into the code
- A doctor profile is `noindex` and out of the sitemap until `status: verified`.
- An OPD row shows only if `status: verified` and `confirmedOn` is set.
- Medical pages (`/symptoms/`, `/emergency/`, `/orthopaedics/`) are `noindex` with a visible "review pending" notice until Dr. Singh approves them.
- `/design-system/` is an internal review page (noindex, not in sitemap).

## Deploy (only after owner approval)
Cloudflare Pages → connect this repo → build command `npm run build`, output `dist`, env `SITE_URL=https://<domain>` and `NODE_VERSION=22`.
Preview deployments on `*.pages.dev` send `X-Robots-Tag: noindex` (see `public/_headers`).
Rollback: Cloudflare Pages → Deployments → pick the previous deployment → "Rollback".

## Tools and skills used
| Tool | Source | Licence | Use |
|---|---|---|---|
| Astro 7.5.3 | github.com/withastro/astro | MIT | Static site framework |
| Noto Sans Devanagari (@fontsource) | Google Fonts | OFL-1.1 | Typeface, self-hosted |
| Lucide icons (lucide-static) | github.com/lucide-icons/lucide | ISC | Icons, inlined at build |
| Playwright | github.com/microsoft/playwright | Apache-2.0 | Browser tests (dev only) |
| @axe-core/playwright | github.com/dequelabs/axe-core-npm | MPL-2.0 | Accessibility scans (dev only) |
| frontend-design skill | github.com/anthropics/skills (`skills/frontend-design`) | Apache-2.0 | Design direction; guidance read and applied manually (not installed as a skill in this environment) |
| web-design-guidelines skill | github.com/vercel-labs/agent-skills | MIT | UI review checklist; applied manually against vercel-labs/web-interface-guidelines `command.md` (main, Dec 2026) |
