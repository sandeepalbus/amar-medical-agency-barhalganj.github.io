# Amar Medical Agency — Discovery & Design Proposal (Phase 1)

Status: **For owner approval. Nothing here is built or deployed yet.**
Prepared: 25 Dec 2026 · Rev. 3 (both venues, phone, spelling confirmed) · Source of truth: `Amar_Medical_Agency_Claude_Handoff.md` v1.1

---

## 0. What I actually inspected

| Item | Found? | Notes |
|---|---|---|
| Handoff brief (v1.1) | Yes | Read in full. |
| **Dr. Avinash Singh CV** | **Yes (rev. 2)** | 9-page PDF supplied 25 Dec 2026. Extraction in `docs/doctor-profile-extraction.md` (private contact/referee data excluded). The CV file itself is **not** committed to the repo. |
| Doctor/clinic photos, logo | No | None supplied. |
| `amar-medical-agency-website-20260612-205243.zip` (in repo) | Yes | An older static **pharmacy SEO site** (June 2026, 13 files). Details in §1.3. |
| Repo `README.md` | Yes | Describes the pharmacy (prescription/OTC medicines, surgical products, home delivery). |

**Update (rev. 2):** the CV has now been inspected. CV-backed fields are marked *CV* below; they still need the doctor's sign-off before the profile goes from `draft` to `verified`.

---

## 1. Facts register

### 1.1 Status key
- **Supplied-current** — owner gave it for this project, still needs a launch reconfirmation.
- **Second-hand** — taken from the brief's CV extraction; original not seen.
- **Historical** — from earlier conversations; do not publish.
- **Unknown** — must be supplied.

### 1.2 Register

| Fact | Value | Status | Blocks launch? |
|---|---|---|---|
| Business name | Amar Medical Agency | Supplied-current | — |
| Address | College Tiraha, College Road, Barhalganj, Gorakhpur, UP | Supplied-current | Exact wording + map pin |
| PIN (Barhalganj) | 273402 | Owner-confirmed 25 Dec 2026 | — |
| Hindi spelling of town | **बड़हलगंज** | Owner-confirmed 25 Dec 2026 | — |
| Public phone | **8887527372**, used site-wide for both venues | Owner-confirmed 25 Dec 2026 | WhatsApp support not yet stated (button hidden) |
| Google Maps pin | GBP short link `share.google/Z5QG…` not yet resolved | Unknown | Yes (Directions button) |
| Pharmacy business hours | — | Unknown | No (hide until given) |
| Dr. Avinash Singh — MBBS, MS (Orthopaedics) | MBBS: VCSG Govt Medical Science & Research Institute, Srinagar (Pauri Garhwal) 2010–15; MS: HIMS, SRHU Dehradun | CV | Doctor sign-off |
| Assistant Professor, BRD Medical College (from Jan 2025) | "Jan 2025–till date" | CV — reconfirm current | Doctor sign-off |
| Timeline | SR BRD Nov 2022–Dec 2024; SR HIMS Jul 2021–Jul 2022; PG JR HIMS May 2018–May 2021; Internship Mar 2015–Mar 2016 | CV (row mapping inferred from broken PDF table) | Confirm mapping |
| Key skills: trauma surgery, clinical research, arthroplasty, arthroscopy, robotic knee replacement | | CV | See risk R3 |
| Research articles (3 titles: ACL graft technique; meniscal repair all-inside vs inside-out; PHN in proximal humerus fracture) | **No journal/year/DOI in CV** | CV (titles only) | Listed as "research work", not "publications", until citations given |
| Registration: Delhi Medical Council DMC-82676 | | CV | See risk R4 |
| OPD Barhalganj: **Sunday 10:30 AM–6:00 PM** at Amar Medical Agency, College Tiraha, College Road, Barhalganj, Gorakhpur 273402 | owner, 25 Dec 2026 | Owner-confirmed | Map pin |
| OPD Gorakhpur: **Mon–Sat 2:00–7:00 PM** at **Dr Avinash Singh Clinic**, Medical College Road, Rail Vihar Phase-2 Colony, Chargawa(n), Gorakhpur 273004 | owner, 25 Dec 2026 | Owner-confirmed | Map pin; spelling Chargawa vs Chargawan |
| Chargawan listing | Now identified as the doctor's own Gorakhpur clinic (owner, 25 Dec 2026) | Resolved | Check the Justdial listing details match |
| Dr. B. P. Singh (ENT), Friday 2–6 PM | | Historical | Not published |
| Dr. Supriya Gautam / K.G. (Dermatology), Thursday 2–5 PM | | Historical | Not published |
| Consultation fee, nursing services, staff | — | Unknown | Sections hidden |

### 1.3 The existing zip site — finding

It contradicts "there is no existing website". The zip is a ~100 KB GitHub-Pages pharmacy site generated from an "SEO master document": long keyword-led pages (e.g. "Khansi ki dawa near me 273402"), service-area pages for nearby towns, a generic specialist guide (cardiologist and so on) and a 29 KB "content appendix".

Recommendation: **do not migrate any of its content.** It runs into the brief's own rules against keyword stuffing and near-duplicate location pages. If it was ever live, I need its URL so the old pages can be 301-redirected or retired cleanly. The zip should then be removed from the repository root. I would not do that without your OK.

---

## 2. Sitemap (final proposal)

Launch set = **published at launch**, assuming the verification gates pass. Gated = template built, page `noindex` and kept out of the sitemap until its facts are verified.

```
/                                   Launch
/opd/                               Launch   — all OPD schedules, "last confirmed" dates
/doctors/                           Launch   — directory (1 doctor at launch)
/doctors/dr-avinash-singh/          Launch*  — *only once credentials are confirmed
/specialities/orthopaedics/         Launch
/specialities/ent/                  Gated    (doctor not reconfirmed)
/specialities/dermatology/          Gated
/symptoms/                          Launch   — "कहाँ दर्द है?" symptom finder (body-region index)
/orthopaedics/                      Launch   — hub of the 10 body-region categories
/orthopaedics/knee/  …/spine-back/ …/shoulder/ …/hip-pelvis/ …/hand-wrist/
/orthopaedics/foot-ankle/ …/fractures-trauma/ …/bone-health/
/orthopaedics/sports-injuries/ …/paediatric-orthopaedics/ …/procedures-rehabilitation/
                                    Launch only categories with ≥1 reviewed article; others Gated
/orthopaedics/<condition>/          Gated until clinically reviewed (e.g. knee-pain, acl-injury, slip-disc)
/health-guides/                     Launch (index) · /health-guides/fracture-first-aid/ Gated until reviewed
/emergency/                         Launch*  — red-flag guide; *wording must be clinician-reviewed
/pharmacy/                          Folded into /about/ (Phase 3): a separate page would be thin until shop hours/services are confirmed
/nursing/                           Gated (Phase 4)
/about/ /contact/                   Launch
/editorial-policy/ /medical-disclaimer/ /privacy-policy/ /corrections-policy/   Launch
/404                                Launch
```

Changes from the brief, with reasons:
1. **`/symptoms/` added.** This is the "simple symptom-based navigation" you asked for. It is a body-region picker, not a symptom checker, and it does not diagnose.
2. **`/emergency/` added** as its own page. Red flags must be reachable in one tap from every article and must not be hidden in FAQs.
3. **`/pharmacy/` added.** It keeps the store separate from consultation, as §3.4 requires, and gives the pharmacy one honest page instead of the old SEO pages.
4. Condition pages sit flat under `/orthopaedics/<condition>/`, as the brief suggests (`/orthopaedics/knee-pain/`). Categories are hubs that link down. URLs stay short.

---

## 3. Page templates

| Template | Used by | Key blocks |
|---|---|---|
| **Home** | `/` | See wireframe in §5 |
| **Doctor profile** | `/doctors/*` | Photo · name · speciality · qualifications · designation · OPD card · "किन समस्याओं में मिलें" · areas of interest · timeline · publications · registration (if approved) · related guides · verification footer |
| **OPD** | `/opd/` | One OPD card per doctor-venue pair · "Schedule last confirmed: <date>" · how to get a token or appointment (TBD) · emergency note |
| **Speciality hub** | `/specialities/*`, `/orthopaedics/` | Plain description · doctor(s) · body-region tiles · guides |
| **Symptom finder** | `/symptoms/` | Body-region list (text plus a simple SVG figure, both tappable) → common complaints → relevant guide + speciality. The red-flag strip is always visible. |
| **Article** | conditions, guides | Breadcrumb · H1 as patient question · "Short answer" box · body (≤68ch measure) · illustration with caption "शैक्षिक चित्र" · red-flag box · "किस डॉक्टर से मिलें" · FAQ · sources · author / reviewer / dates |
| **Policy** | 4 policy pages | Simple prose layout |
| **Contact** | `/contact/` | Address (copyable) · Call · WhatsApp · Directions · static map image linking to Google Maps (no heavy embed) |

---

## 4. Astro content schema & folder structure

### 4.1 Structure

```
src/
  content.config.ts            # Zod schemas (Astro 5 content layer)
  content/
    doctors/        dr-avinash-singh.md
    opd/            avinash-barhalganj-sunday.yaml   # schedules separate from profiles
    specialities/   orthopaedics.md  ent.md  dermatology.md
    categories/     knee.md  spine-back.md …
    articles/       knee-pain.mdx  acl-injury.mdx …
    sources/        log.yaml                          # source + review log (governance)
  data/site.ts                 # NAP: name, address, phone, map URL, verified_on
  components/  Header Footer MobileActionBar DoctorCard OpdCard VerificationBadge
               Breadcrumbs ArticleCard ShortAnswer RedFlagBox MedicalReviewNote
               SymptomRegionPicker BodyFigure.svg ContactActions SkipLink
  layouts/     BaseLayout DoctorLayout ArticleLayout PolicyLayout
  pages/       (routes per §2; dynamic [slug].astro per collection)
  styles/      tokens.css  global.css
public/ images/ fonts/ robots.txt _headers _redirects
tests/ e2e/*.spec.ts (Playwright)  a11y/*.spec.ts (@axe-core/playwright)
```

### 4.2 Core schemas (abridged)

```ts
const status = z.enum(['draft', 'verified', 'retired']);

doctors: z.object({
  name: z.string(), slug: z.string(),
  speciality: reference('specialities'),
  qualifications: z.array(z.string()).min(1),
  designation: z.string().nullable(), institution: z.string().nullable(),
  designation_verified_on: z.coerce.date().nullable(),
  registration: z.object({ council: z.string(), number: z.string(),
                           verified_on: z.coerce.date().nullable(),
                           display: z.boolean().default(false) }).nullable(),
  interests: z.array(z.string()).default([]),
  timeline: z.array(z.object({ role: z.string(), org: z.string(),
                               from: z.string(), to: z.string().nullable() })),
  publications: z.array(z.object({ title: z.string(), journal: z.string(),
                                   year: z.number(), doi: z.string().optional() })).default([]),
  photo: image().nullable(), photo_consent_on: z.coerce.date().nullable(),
  source: z.string(),            // e.g. "CV dated …"
  status,
}).refine(d => d.status !== 'verified' || (d.designation_verified_on && d.photo_consent_on !== undefined),
          'Verified doctor needs verification dates');

opd: z.object({
  doctor: reference('doctors'), venue: z.string(),
  weekday: z.enum(['sun','mon','tue','wed','thu','fri','sat']),
  start: z.string().regex(/^\d{2}:\d{2}$/), end: z.string().regex(/^\d{2}:\d{2}$/),
  confirmed_on: z.coerce.date().nullable(), booking: z.string().nullable(), status,
});

articles: z.object({
  title: z.string(), description: z.string().max(160),
  category: reference('categories'), speciality: reference('specialities'),
  author: z.string(),
  reviewer: z.object({ doctor: reference('doctors'), reviewed_on: z.coerce.date() }).nullable(),
  published_on: z.coerce.date().nullable(), updated_on: z.coerce.date(),
  next_review_due: z.coerce.date().nullable(),
  sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.string().url() })).min(2),
  risk: z.enum(['standard', 'high']),     // high = red-flag/trauma content, reviewed more often
  status,
});
```

**Build-time guards:** these are not conventions; the build fails if any of them breaks.
- A page is indexable **only if** `status === 'verified'`. An article also needs a `reviewer`, and an OPD card needs `confirmed_on`.
- The sitemap is generated from that same filter, so drafts can never leak.
- The "Medically reviewed by" component renders only when `reviewer` is set.
- A draft OPD renders in dev previews with a visible amber "Not yet confirmed" badge, never in production.
- Call and Directions buttons render only when `site.phone` / `site.mapUrl` have a `verified_on`.

---

## 5. Mobile-first homepage wireframe (360 px)

Design idea, following the frontend-design skill ("open with the most characteristic element of the subject"): the most useful local fact here is **"हड्डी रोग OPD — हर रविवार, 10:30–6:00, College Tiraha (plus Mon–Sat Gorakhpur)"**. So the hero **is the OPD slip** (OPD पर्ची), styled like a clean, printed token or appointment slip. It does not use a stock "smiling doctor" banner. This is the one memorable element; the rest of the page stays quiet.

```
┌────────────────────────────────────┐
│ [Logo] अमर मेडिकल एजेंसी    [मेन्यू ☰] │  56px header, not sticky
│        बड़हलगंज, गोरखपुर              │
├────────────────────────────────────┤
│ डॉक्टर, OPD और स्वास्थ्य की          │  H1, 28/36
│ सही जानकारी                          │
│ College Tiraha पर विशेषज्ञ डॉक्टरों     │  1 line intro, 17px
│ का OPD और दवा दुकान।                 │
│ ┌──────────── OPD पर्ची ───────────┐ │  ◄ the signature element
│ │ हड्डी रोग (Orthopaedics)          │ │
│ │ डॉ. अविनाश सिंह · MBBS, MS (Ortho) │ │
│ │ ───────────────────────────────  │ │  perforated top edge, ruled lines
│ │ बड़हलगंज  रविवार  10:30 AM – 6:00 PM │ │  times in tabular numerals, 22px
│ │   अमर मेडिकल एजेंसी, College Tiraha  │ │
│ │ गोरखपुर  सोम–शनि  2:00 – 7:00 PM    │ │  second row
│ │   डॉ. अविनाश सिंह क्लिनिक, चरगांवा  │ │
│ │ 📞 8887527372                     │ │
│ │ ✓ समय की पुष्टि: [तारीख़ TODO]     │ │  green verified line (real date only)
│ │ [ प्रोफ़ाइल देखें ]  [ सभी OPD ]     │ │
│ └──────────────────────────────────┘ │
├────────────────────────────────────┤
│ कहाँ तकलीफ़ है?                        │  symptom shortcuts: 2-col text tiles
│ [घुटना]   [कमर/पीठ]                   │  each ≥ 48px tall, label + small line icon
│ [गर्दन/कंधा] [कूल्हा]                    │
│ [हाथ/कलाई] [एड़ी/पैर]                   │
│ [चोट/फ्रैक्चर] [बच्चों की हड्डी]          │
│ सभी समस्याएँ →                         │
├────────────────────────────────────┤
│ ⚠ तुरंत अस्पताल जाएँ अगर…              │  red-flag strip (red = urgency only)
│ हड्डी बाहर दिखे · तेज़ चोट/हादसा · …    │  links to /emergency/
│ (OPD का इंतज़ार न करें)                  │
├────────────────────────────────────┤
│ हमारे डॉक्टर                           │  directory list, not a carousel
│ [photo] डॉ. अविनाश सिंह                │
│         हड्डी रोग · रविवार              │
│ (more doctors appear as verified)      │
├────────────────────────────────────┤
│ स्वास्थ्य जानकारी                        │  only reviewed guides; section hidden if 0
│ • घुटने में दर्द: कब डॉक्टर को दिखाएँ?    │
├────────────────────────────────────┤
│ कैसे पहुँचें                             │
│ अमर मेडिकल एजेंसी, College Tiraha,      │
│ College Road, बड़हलगंज, गोरखपुर 2734xx   │
│ [ 📞 कॉल करें ] [ 🧭 रास्ता देखें ]        │  full-width text buttons
│ दुकान का समय: ___ (OPD समय अलग है)       │  explicit distinction
├────────────────────────────────────┤
│ Footer: नीतियाँ · अस्वीकरण · संपर्क      │
└────────────────────────────────────┘
┌────────────────────────────────────┐
│ [📞 कॉल]   [🧭 रास्ता]   [🗓 OPD]       │  bottom action bar, 56px, safe-area padded;
└────────────────────────────────────┘  body gets equal bottom padding so nothing is hidden
```

Desktop (≥ 960 px): OPD slip on the right, intro and symptom tiles on the left, a 12-column grid, max width 1120 px, and no bottom bar (header actions instead).

---

## 6. Design system

### 6.1 Direction: "Printed clinic slip, digital clarity"
Taken from the subject's own vernacular: the OPD पर्ची, a prescription pad's ruled lines, rubber-stamp "confirmed" marks and the blue ink of a doctor's pen. I avoid what frontend-design lists as AI or template defaults: gradient heroes, glassmorphism, identical shadowed SaaS cards, tracked-out all-caps eyebrows, neon accents, and fade-up on scroll.

### 6.2 Colour tokens (contrast measured against WCAG 2.x)

| Token | Hex | Role | On white | On mist |
|---|---|---|---|---|
| `--ink` | `#0E2640` | Text, headings | 15.3:1 | 13.9:1 |
| `--blue` | `#1D4F91` | Primary buttons, links, brand | 8.1:1 (white text on it 8.1:1) | 7.4:1 |
| `--blue-soft` | `#2B6CC4` | Focus ring, icons, large text only | 5.2:1 | 4.7:1 |
| `--mist` | `#EEF4FB` | Section surfaces, slip background | — | — |
| `--paper` | `#FFFFFF` | Page | — | — |
| `--muted` | `#4A5D73` | Secondary text (meta, captions) | 6.8:1 | 6.1:1 |
| `--red` | `#B42318` | **Urgency only** (red flags, emergency) | 6.6:1 | 5.9:1 |
| `--green` | `#17663F` | "Confirmed" marks | 7.0:1 | 6.3:1 |
| `--amber` | `#8A4B00` | "Not yet confirmed" (dev and preview only) | 6.8:1 | 6.1:1 |

Rule: the brand red appears in the logo only. In the UI, red always means "urgent", so the meaning never gets diluted.

### 6.3 Typography

**Recommended: Noto Sans Devanagari** (OFL, Google). One family for both Hindi and Latin; its Latin glyphs cover the English terms in brackets. Why I recommend it:
- It has the most complete conjunct (संयुक्ताक्षर) and matra coverage of the free fonts, so medical words like "क्षतिग्रस्त" and "स्पॉन्डिलाइटिस" render cleanly.
- A large x-height reads well on small Android screens.
- One family keeps the download small.

Self-host it as WOFF2 in weights 400/600/700, subset to Devanagari + Basic Latin, with `font-display: swap` and the regular weight preloaded. Skipping Inter saves a request. **Alternative:** Mukta (Ek Type, OFL), which is warmer, if you find Noto too neutral. I can show both side by side with real copy before we lock this.

| Role | Mobile | Desktop | Line-height | Weight |
|---|---|---|---|---|
| Display (H1) | 28px | 40px | 1.3 | 700 |
| H2 | 22px | 28px | 1.35 | 700 |
| H3 | 19px | 21px | 1.4 | 600 |
| Body | **18px** | 18px | **1.75** | 400 |
| Small / meta | 15px | 15px | 1.6 | 400 |
| OPD time | 22px | 26px | 1.2 | 600, `tabular-nums` |

Devanagari needs more height than Latin because of the shirorekha and matras above and below the line. So I use an 18px body minimum, line-height ≥ 1.7, no letter-spacing changes and no all-caps anywhere. The article measure is capped at 68ch.

### 6.4 Scale and shape
- Spacing: 4-based scale, `4 8 12 16 24 32 48 64`.
- Radius: one value for controls (`8px`) and one for the slip and cards (`12px`).
- Shadow: one subtle level only (`0 1px 2px rgb(14 38 64 / .08)`). Most separation comes from the mist surface and 1px `#D5E1EF` rules.
- Breakpoints: `360` (base) · `600` · `960` · `1200`.
- Icons: Lucide (ISC licence), 20px, 1.75 stroke. Each one is inlined as SVG with `aria-hidden` and always sits next to a text label.

### 6.5 Components
Buttons (primary filled blue, secondary outline, full-width on mobile, min height 48px) · Text link (underlined in body) · `OpdCard` (the slip) · `DoctorCard` (list row with photo) · `VerificationBadge` (confirmed / not confirmed) · `RegionTile` · `ShortAnswer` box · `RedFlagBox` · `MedicalReviewNote` · `Breadcrumbs` · `MobileActionBar` · Header with `<details>` menu (works **without JS**) · `Figure` with caption "शैक्षिक चित्र — वास्तविक मरीज़ नहीं" · FAQ using native `<details>`.

### 6.6 Motion
None on load or on scroll. Only state changes: menu open, hover and press. These use `transform`/`opacity`, ≤150 ms, and are switched off under `prefers-reduced-motion`.

### 6.7 Medical illustrations
Original flat SVG line illustrations (ink and blue on mist, 2 colours), such as knee anatomy, spine segments and a sling. Each is labelled in Hindi and English, captioned as educational, and kept as inline SVG (typically a few KB). No AI-generated imagery of the doctor or the clinic.

---

## 7. Implementation plan — Astro + Cloudflare Pages

**Stack:** Astro 5 (static output, zero client JS by default) · TypeScript strict · Markdown/MDX content collections with Zod · plain CSS with custom-property tokens (no Tailwind; a small site doesn't need it) · `@astrojs/sitemap` with a custom filter · `astro:assets` for responsive AVIF/WebP images · Playwright + `@axe-core/playwright` · GitHub Actions CI.

**Client JS budget:** ~0 KB. The menu uses `<details>`, the FAQ uses `<details>`, and the symptom picker is plain links. Core content works with JS disabled, which is an acceptance criterion.

**Structured data** (visible content only): `MedicalClinic`/`Pharmacy`, after the business entity is confirmed · `Physician` + `ProfilePage` · `MedicalWebPage` for reviewed articles · `BreadcrumbList`. No ratings, reviews or FAQ schema.

**Cloudflare Pages:**
1. Connect this GitHub repo. Build `npm run build`, output `dist/`, Node LTS pinned through `.nvmrc`.
2. Each PR gets a preview deployment. Previews send `X-Robots-Tag: noindex` through `_headers`, scoped to `*.pages.dev`.
3. Production goes live only on a custom domain you approve. **Rollback:** Cloudflare Pages → Deployments → "Rollback to this deployment" (instant), or revert the commit.
4. `_headers`: security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy) and long-cache immutable assets.

Note on the repo name: `*.github.io` only serves as a GitHub Pages user site when it matches the account name (`sandeepalbus.github.io`). This repo will not, so the name has no effect on Cloudflare. It can stay or be renamed later.

**CI gates (each PR):** `astro check` · build (schema validation) · link check · Playwright journeys at 360×740, 412×915 and 1280×800 · axe scan (0 serious or critical violations) · a sitemap test that asserts no draft URLs appear.

**Phases:**
1. ✅ This proposal → **your approval**.
2. Design tokens + component sheet page with real Hindi copy, screenshot review.
3. Core pages (Home, OPD, Doctors, Profile, Orthopaedics hub, Symptoms, Contact, Policies), with real-browser tests.
4. Article template + 3–5 priority drafts (knee pain, lower back pain, fracture first aid, ACL injury, frozen shoulder), kept as **drafts** until Dr. Singh reviews them.
5. QA, Lighthouse/WebPageTest run on throttled mobile (I report measured numbers, not claims), then deploy **only on your explicit go-ahead**.

---

## 8. Review against Vercel Web Interface Guidelines (design-stage audit)

Source: `vercel-labs/web-interface-guidelines` `command.md` (main branch, fetched 25 Dec 2026). The skill pins commit `434b7f9`; I will re-check against that pin when auditing the code.

| Area | Guideline | This design | Status |
|---|---|---|---|
| Accessibility | Semantic HTML first, hierarchical headings, skip link | One H1 per page, landmarks, skip link in BaseLayout | ✓ planned |
| | Icon-only buttons need labels; decorative icons `aria-hidden` | No icon-only actions; Lucide icons are decorative | ✓ |
| | Links for navigation, buttons for actions | Call/Directions/WhatsApp are `<a href="tel:/https:">` | ✓ |
| | Images have alt | Doctor photo alt = name + speciality; figures get descriptive alt | ✓ |
| Focus | Visible `:focus-visible` ring; never remove outlines | 3px `--blue-soft` ring + 2px offset | ✓ |
| | Sticky elements must not hide focused content | Bottom bar + `scroll-padding-bottom` and body padding | ✓ planned, will test |
| Forms | Labels, autocomplete, correct `inputmode` | No forms at launch (calls/WhatsApp only). This removes privacy risk | ✓ n/a |
| Animation | Respect reduced motion; animate only transform/opacity; no `transition: all` | §6.6 | ✓ |
| Typography | `…` and curly quotes; nbsp in units; `tabular-nums`; balanced headings | `10:30 AM` with nbsp, `tabular-nums` on times, `text-wrap: balance` on H1/H2 | ✓ |
| Content | Handle long text, empty states | Long Hindi doctor titles wrap; empty sections (guides, doctors) are hidden, not shown empty | ✓ |
| Images | Explicit width/height; lazy below fold; priority above fold | `astro:assets` sets dimensions; doctor photo on the profile gets `fetchpriority="high"` | ✓ |
| Performance | Preload critical font, `font-display: swap` | Regular weight preloaded; no third-party scripts; static map image instead of a Maps iframe | ✓ |
| Navigation | URL reflects state; links middle-clickable | Symptom picker uses real URLs, with no JS state | ✓ |
| Touch | `touch-action: manipulation`; deliberate tap highlight; safe areas | Applied globally; bottom bar uses `env(safe-area-inset-bottom)` | ✓ |
| Anti-patterns | No `user-scalable=no`/`maximum-scale=1` | Zoom stays enabled (important for older users) | ✓ |
| Theming | `theme-color` matches background | `#FFFFFF`; no dark mode at launch (YAGNI) | ✓ |
| i18n | `lang`, `translate="no"` on brand, `Intl` dates | `<html lang="hi">`, English terms wrapped in `lang="en"`, dates through `Intl.DateTimeFormat('hi-IN')` | ✓ |
| Copy | "Title Case for headings/buttons" | **Deliberate deviation:** this rule doesn't apply to Devanagari, and English bits use sentence case, following frontend-design | ⚠ justified |
| Copy | Specific button labels | "कॉल करें", "रास्ता देखें", "प्रोफ़ाइल देखें", not "आगे बढ़ें" | ✓ |

Open items to verify in code: focus never hidden behind the bottom bar, real-device Devanagari rendering (Android WebView/Chrome), and colour contrast of the final illustration palette.

---

## 9. Recommended tools/skills

| Tool | Source | Licence | Use | Compatibility |
|---|---|---|---|---|
| frontend-design | github.com/anthropics/skills | Apache-2.0 | Design direction (applied in §5–6) | Not installed as a skill in this environment. I read its SKILL.md and followed it manually, as the brief allows. |
| web-design-guidelines | github.com/vercel-labs/agent-skills | MIT (per README) | Review pass (§8 now, code audit later) | Framework-agnostic; React-specific rules (hydration) don't apply |
| Playwright | github.com/microsoft/playwright | Apache-2.0 | E2E + viewport tests | Pre-installed here; added as a dev dependency |
| axe-core (`@axe-core/playwright`) | github.com/dequelabs/axe-core | MPL-2.0 | Automated a11y scan | Dev-only, not shipped |
| Lucide | github.com/lucide-icons/lucide | ISC | Icons | Inline SVG, no runtime |
| Noto Sans Devanagari | Google Fonts | OFL-1.1 | Typeface | Self-hosted |
| **Not recommended:** Tailwind, shadcn/ui, React islands, "SEO mega-skills" | | | | Not needed for a ~0 JS static site |

---

## 10. Risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | **CV not available**, so every credential is second-hand | Profile stays `draft` until the CV is uploaded and checked |
| R2 | Old SEO pharmacy site may be live and indexed; keyword-heavy content could hurt trust | Get its URL; plan 301s/retirement; don't reuse its copy |
| R3 | "Robotic knee replacement" or "arthroplasty" may read as if done **at this OPD** | Phrase as "clinical interests". Name the hospital where procedures happen only if confirmed. The OPD card says "consultation only" |
| R4 | Registration shown is **Delhi** Medical Council while practising in UP | Ask the doctor which registration to display, and verify it on the NMC Indian Medical Register. Not a legal opinion; owner and doctor decide |
| R5 | ~~Chargawan listing conflated with Barhalganj~~ Resolved: it is the separate Gorakhpur clinic; shown as its own OPD card | Keep the two venues as separate records |
| R6 | Agency hours confused with OPD hours | Separate fields, separate labels ("दुकान का समय" vs "OPD समय") |
| R7 | Emergency wording errors | `/emergency/` and red-flag boxes go out only after clinician review; the draft wording is marked as such |
| R8 | Hindi spelling of the town inconsistent | Confirm "बड़हलगंज", then use one constant site-wide |
| R9 | Doctor is a government medical college faculty member; advertising private OPD hours next to the BRD designation may be subject to UP government service / NPA rules | Doctor to confirm he is permitted to advertise private practice and wants the designation shown. Not a legal opinion |
| R10 | Stock imagery can make the site look like a generic hospital template, or imply a stock person is the doctor/clinic | Stock only for contextual scenes (X-ray, knee support, physiotherapy), licence logged in `public/images/CREDITS.md`, never captioned as the doctor/clinic; doctor slot uses a monogram placeholder until a real photo arrives |
