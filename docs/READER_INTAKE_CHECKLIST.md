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

## Verified JA11–JA13 source-quality audit (23 December 2026; metadata only)

[PR #33](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/33), exact code `f11685dfcb790747fb93789da30db8675f42bf64`, tree `6d1dd90ba8755edb645e9be1c2ebc04b5767aa8f`. feature 51440073523/job158954815083, pr 51440124990/job158954996238, main 51441135565/job158959829246, pages 51441135496/job158958464144 passed. 133 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes). Initial exact main Verify failed closed on the unchanged JA547 publisher HTML/PDF source; independent complete source verifier and parallel Pages source passed, one unchanged exact retry passed all gates. No guard weakened. No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-23T21:46:59.174754+00:00, route proof SHA-256 `e15e15f3e24623492ac342d1d62253436f5935cee6cba9e1bd1daf23c90c0d85`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA11 / USJ011 (100:15–102:28) | 91 | 59 | 27 | 3 | 2 | 14 on 11 rows |
| JA12 / USJ016 (102:31–109:36) | 296 | 214 | 72 | 8 | 2 | 29 on 29 rows |
| JA13 / USJ017 (110:2–111:22) | 66 | 51 | 10 | 3 | 2 | 10 on 10 rows |
| **Total** | **453** | **324** | **109** | **14** | **6** | **53 on 50 rows** |

All 433 narrative rows require specialist adjudication. Two proposal rows are title boundaries, not narrative. The exact pre-existing source receipts verify 59 bounded English paragraphs, 16 Pāli verse IDs and 15 nonverse IDs; current JA12 actor paragraph pins remain 23,23,23,26. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 12 summary-only audits: **1,701 inspected rows** (628 provisional lexical-support, 992 pending/uncertain, 59 non-narrative, 22 boundaries), 242 English archive paragraphs, 52 canonical Pāli verse IDs and 67 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA11 audit](JA11_SOURCE_REVIEW.md) · [JA12 audit](JA12_SOURCE_REVIEW.md) · [JA13 audit](JA13_SOURCE_REVIEW.md).

## Verified JA14–JA16 source-quality audit (23 December 2026; metadata only)

[PR #34](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/34), exact code `e4b28240af4c6b8f7afda8e6f7d4c3c640898b9c`, tree `61ced1b63a68ccc27b567667a62fe46c675087d2`. feature 51450953436/job158994046868, pr 51450977636/job158992059747, main 51452600504/job158997543766, pages 51452600536/job158997544820 passed. 136 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes). Feature verification initially failed closed on an unchanged JA547 publisher witness. Fresh independent complete source verification reproduced the exact report, and the unchanged feature retry passed; no verification rule was weakened. No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-23T22:46:40.133357+00:00, route proof SHA-256 `51fed3af457ab5d809d46cb31f68ff77b287f9b559c1fa3d7db3d10ca8ed83ca`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA14 / USJ018 (111:25–113:40) | 100 | 66 | 29 | 3 | 2 | 7 on 7 rows |
| JA15 / USJ019 (114:0–114:34) | 35 | 13 | 19 | 1 | 2 | 0 recorded |
| JA16 / USJ020 (115:0–117:41) | 120 | 47 | 70 | 1 | 2 | 0 recorded |
| **Total** | **255** | **126** | **118** | **5** | **6** | **7 on 7 rows** |

All 244 narrative rows require specialist adjudication. The seven JA14 proposals are unaccepted: five narrative, one title boundary and one non-narrative running header. No proposal recorded in JA15 or JA16 does not mean those rows are certified. The exact pre-existing source receipts verify 40 bounded English paragraphs, 12 Pāli verse IDs and 15 nonverse IDs. Current character paragraph pins remain JA14 13,12,15,1; JA15 4,4,4,1; JA16 15,11,11,15,1. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 15 summary-only audits: **1,956 inspected rows** (754 provisional lexical-support, 1,110 pending/uncertain, 64 non-narrative, 28 boundaries), 282 English archive paragraphs, 64 canonical Pāli verse IDs and 82 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA14 audit](JA14_SOURCE_REVIEW.md) · [JA15 audit](JA15_SOURCE_REVIEW.md) · [JA16 audit](JA16_SOURCE_REVIEW.md).

## Verified JA17–JA19 source-quality audit (23 December 2026; metadata only)

[PR #35](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/35), exact code `5873c2292de7885807e482280d795a9e1daa5e90`, tree `dde7de3228fde45793fc57226796cd915789a4a2`. feature 51461980715/job159029353051, pr 51461988845/job159029380456, main 51463112738/job159033194429, pages 51463112758/job159033195200 passed. 139 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes). All exact feature, PR and main CI gates passed without retry. No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-23T23:27:21.672512+00:00, route proof SHA-256 `f92d633dffc3bd20cdeecfbc5d4966018897049e4a043bb7e4acc97c4bde456f`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA17 / USJ012 (118:0–118:40) | 41 | 15 | 21 | 3 | 2 | 0 recorded |
| JA18 / USJ021 (119:0–120:31) | 73 | 26 | 42 | 3 | 2 | 0 recorded |
| JA19 / USJ013 (120:34–121:27) | 32 | 12 | 18 | 0 | 2 | 0 recorded |
| **Total** | **146** | **53** | **81** | **6** | **6** | **0 recorded** |

All 134 narrative rows require specialist adjudication. No proposal recorded does not mean those rows are certified or free of source uncertainty. The exact pre-existing source receipts verify 26 bounded English paragraphs, 12 Pāli verse IDs and 15 nonverse IDs. Current character paragraph pins remain JA17 5,5,7,1,1; JA18 4,4,7,8; JA19 1,2,4,4. Canonical and Sinhala catalogue numbering differ by edition and are not rewritten. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 18 summary-only audits: **2,102 inspected rows** (807 provisional lexical-support, 1,191 pending/uncertain, 70 non-narrative, 34 boundaries), 308 English archive paragraphs, 76 canonical Pāli verse IDs and 97 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA17 audit](JA17_SOURCE_REVIEW.md) · [JA18 audit](JA18_SOURCE_REVIEW.md) · [JA19 audit](JA19_SOURCE_REVIEW.md).

## Verified JA20–JA22 source-quality audit (24 December 2026; metadata only)

[PR #36](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/36), exact code `65c03d3697730c8c4e3dbcb284b45f3795b26201`, tree `74b6a263f3660c3d30615fc0c45f3115da9ce75c`. feature 51471381506/job159061122744, pr 51471391160/job159061153948, main 51472496883/job159064917654, pages 51472496680/job159064917181 passed. 142 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes).  No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-24T00:26:38.209768+00:00, route proof SHA-256 `8ebb9135da49fe5f9e7ddae0a5a761f10fefad5804ab312737192a45c30575e9`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA20 / USJ022 (121:28–123:24) | 73 | 24 | 43 | 4 | 2 | 0 recorded |
| JA21 / USJ014 (123:28–124:37) | 52 | 19 | 25 | 6 | 2 | 0 recorded |
| JA22 / USJ023 (124:38–127:10) | 101 | 38 | 53 | 8 | 2 | 0 recorded |
| **Total** | **226** | **81** | **121** | **18** | **6** | **0 recorded** |

All 202 narrative rows require specialist adjudication. No proposals recorded does not mean those rows are certified or free of source uncertainty. Exact pre-existing source receipts verify 34 bounded English paragraphs, 12 Pāli verse IDs and 21 nonverse IDs (JA20 has 11 native nonverse keys). Current character paragraph pins remain JA20 1,1,7,4,8; JA21 1,1,2,3,3; JA22 6,13,3,3,6. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 21 summary-only audits: **2,328 inspected rows** (888 provisional lexical support, 1,312 uncertain narrative, 88 non-narrative, 40 boundaries), 342 English archive paragraphs, 88 canonical Pāli verse IDs and 118 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA20 audit](JA20_SOURCE_REVIEW.md) · [JA21 audit](JA21_SOURCE_REVIEW.md) · [JA22 audit](JA22_SOURCE_REVIEW.md).
