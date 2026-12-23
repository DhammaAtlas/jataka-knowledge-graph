# Puskola reader readiness checklist

The same physical-book component is used for the source-complete provisional narrative and the source-linked summary reader. New releases must meet all applicable gates on the **first** publication, not rely on later UI retrofit.

1. **Source and identity:** pin the independent Sinhala catalogue and exact Pāli locator; preserve the verified English commentary paragraph receipt and source SHA-256 where available. Never silently promote a summary or uncertain OCR to a complete verified edition.
2. **Coverage:** retain the explicit status (summary-only, provisional source-complete, or independently proofread). Record exact source paragraph/line ranges, complete witness coverage, and unresolved OCR; attach the existing source/Verify 1 Line UI.
3. **Illustration:** provide original/licensed/public-domain story-specific scene artwork with an asset path, attribution/licence and localized caption clearly distinguishing illustration from source evidence. AI artwork must be captioned as generated. Reusing art from an unrelated story is not allowed. If appropriate art is missing, the shared reader shows a clearly marked neutral decorative plate, and the story remains illustration-incomplete rather than pretending a scene exists.
4. **Shared reader:** test the canonical cover number/title, desktop paired illustrated spreads, mobile portrait art + text, bilingual labels, measured exact-text reassembly, no clipping/inner page scrolling, keyboard/corner/touch navigation, reduced motion, source drawer, bookmark and Day/Night contrast.
5. **Release:** run exact pinned source verifier, unit tests, static build and native Chromium tests at 1440px/390px, Day/Night and Sinhala/English. Merge only after CI, compare both published hosts against the exact manifest and update the run/review logs.

## Current illustration and reader readiness baseline (Run 2 verified release)

| Metric | Current |
|---|---:|
| Indexed story identities / catalogue slots | 30 / 550 |
| Source-complete provisional readers / summary-only | 1 / 29 |
| Certified complete books | 0 |
| Stories with story-specific existing scene artwork | 1 / 30 (JA28) |
| Existing scene-art assets | 4 (6 JA28 scenes; reused only within JA28) |
| Summary-only stories needing scene-art review | 29 |
| Unresolved JA28 OCR readings | 4 |

This counts only actual local story artwork, not a decorative title page, cover, facsimile, catalogue title or generated placeholder. New image metadata should be validated in the story/reader intake manifest before incorporation; no historical imagery claim is implied.

**Current readiness, Site v45:** story-specific illustration 7/30 (JA1, JA3–7, JA28), 23 gaps; 29 summary-only and one provisional full reader still unchanged. Six new original editorial images and two archival alternatives passed independent source-link, registry, contrast/layout, native 24-case illustration and live gates. Subsequent artwork is not full-book source certification.

**Current readiness, Site v46:** story-specific illustration 9/30 (JA1, JA3–9, JA28), 21 gaps, 29 summary-only and one provisional full reader unchanged. Native 32-case illustration and live 55/55 gates passed; artwork is not source certification.

**Current readiness Site v47:** JA28 Scholar Desk works with four unchanged uncertainties and pinned crop references; 9/30 story artwork, 21 live gaps,29 summary-only. No source certification claimed.

**Current scope v48:** 11/30 source-grounded illustrations live, 19 gaps. No new full reader or OCR certification; existing four JA28 flags unchanged.

**Current scope v59:** 30/30 indexed stories now have source-grounded editorial illustrations, including JA12 USJ016. 520 catalogue entries remain queued. No new full reader or OCR certification; existing four JA28 flags unchanged.

## Verified JA10 source-quality audit (23 December 2026; metadata only)

[PR #32](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/32), code `ca928caef2b942249d08f962697c59d48621be74`, tree `d4eea6ff8767d53ec5b3c961e47492a66e07a228`. Feature 51429203396/job158918707409, PR51429228861/job158917469871, main Verify51430762999/job158922798316 and Pages51430763257/job158922800024 passed; 130 local tests without skips and unchanged exact source report. Initial feature CI failed closed on the existing JA547 publisher witness; independent exact source verification passed and one unchanged retry succeeded. No gate weakening. No new ChatGPT Site deployment; Site v59 unchanged. Fresh both-host route recheck accounted for all 156 URLs: 78 Pages exact, 76 Site direct exact, root HTML normalized only for known hosting-script insertion, and the Site index canonical same-origin redirect to that exact normalized root. Completed 2026-12-23T20:46:59.864389Z, route evidence SHA-256 `9613325cd7a07a8046a96c01bc8fb160b88138544625c8435dcc82d2740564de`.

JA10 USJ010 first complete quote-free row triage of the already pinned Sinhala OCR witness: 82 rows PDF98:16–100:14, next actual heading100:15; 72 narrative rows all pending, of which 12 contain 14 unaccepted candidate glyph/segmentation changes, and 60 need other manual review. Eight non-narrative rows and two boundary rows; 0 certified. Four exact Pāli verse segments and 11 nonverse IDs, 14 Chalmers paragraphs and four existing actor pins, and USJ catalogue row010 independently reverified. Ledger `970a8195c1e3d2b88de7ab6cfdf94bec5f6ff8a7770b84a576aa78f14afa3515`; no raw OCR/source text corrections or scans published, no source/graph/queue/reader/art changes. JA10 remains summary-only; JA28 four OCR flags remain unchanged.

Cumulative nine summary-only audits: **1,248 inspected rows** (304 prior provisional lexical-support rows, 883 pending/uncertain including the 72 JA10 narrative rows, 45 non-narrative, 16 edition boundaries), 0 certified transcription rows. 183 English archive paragraphs, 36 canonical Pāli verse IDs, 52 nonverse IDs. No new story or complete reader; 30/30 indexed artwork remains distinct from source certification. Latest UI release remains v59.

[JA10 audit and limitations](JA10_SOURCE_REVIEW.md).
