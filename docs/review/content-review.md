# Content review log

Medical content is published only after Dr. Avinash Singh reviews the final text.
Until then every article has `status: draft`. Production builds (`npm run build`) leave drafts out entirely; review builds (`npm run build:review`, used for the preview file) include them as `noindex` pages with "समीक्षा बाकी" shown.

## How to publish a reviewed article
1. Doctor reads the page (review build / preview file) and returns corrections.
2. Apply corrections, then in the article's front matter set:
   `reviewer: { doctor: dr-avinash-singh, reviewedOn: YYYY-MM-DD }`, `publishedOn`, and `status: verified`.
   (The schema refuses `verified` without a reviewer.)
3. Rebuild. The article then gets indexed, enters the sitemap, and shows the reviewer's name.

## Status (25 Dec 2026)

| Article | Sources | Doctor review |
|---|---|---|
| knee-pain | NHS, MedlinePlus | pending |
| knee-osteoarthritis | NICE NG226, AAOS, NHS | pending |
| acl-injury | AAOS, NHS | pending |
| lower-back-pain | NICE NG59, NHS, MedlinePlus | pending |
| slip-disc-sciatica | NHS ×2, AAOS, NICE NG59 | pending |
| neck-pain | NHS, AAOS | pending |
| frozen-shoulder | NHS, AAOS | pending |
| hip-pain | NHS, AAOS ×2 | pending |
| carpal-tunnel-syndrome | NHS, AAOS | pending |
| heel-pain | NHS ×2, AAOS | pending |
| ankle-sprain | NHS, AAOS, MedlinePlus | pending |
| plaster-care | AAOS, NHS | pending |
| osteoporosis | NHS, AAOS, MedlinePlus | pending |
| bow-legs-knock-knees | AAOS, MedlinePlus | pending |

Also pending review: `/symptoms/` (src/data/regions.ts), `/emergency/`, the red-flag lists, and the doctor profile (photo with consent, designation confirmation, his OK to publicise private OPD — risk R9).

## Editorial rules applied
- No medicine names, doses or prescription advice; "डॉक्टर की सलाह पर दवा" only.
- No outcome or cure promises; surgery described as one option among others.
- Every article: short answer, red flags with "OPD का इंतज़ार न करें / 108", which doctor, sources.
- Fees and token system not stated anywhere (not confirmed): pages say "कॉल करें".
