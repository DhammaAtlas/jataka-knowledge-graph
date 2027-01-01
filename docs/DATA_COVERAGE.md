# Jātaka Cosmos — data coverage and ongoing release log

**Verified baseline: 26 December 2026, Site v76.** This is the public Jātaka Cosmos project, not Tipiṭaka Cosmos. These counts come from the actual generated [verification report](../graph/verification_report.json), [catalogue](../packs/catalogue/catalogue.json), [quality metrics](QUALITY_METRICS.json) and [source register](SOURCE_REGISTER.md). A count of source records is not a count of fully verified books.

## Corpus dashboard

| Metric | Verified state |
|---|---:|
| Numbered catalogue slots (USJ witness) | 550 |
| Separate Sinhala-script titles (temple index; one alternative source title) | 549 + 1 |
| Independent Pāli catalogue titles | 547 |
| Source-verified indexed story identities | 30 (5.45% of 550) |
| Awaiting verified crosswalk/ingestion | 520 |
| Strict title-match candidates, research-only | 84 |
| Exact canonical Pāli segments | 126 |
| Pinned primary source receipts | 90 |
| Commentary-scoped character appearances | 142 |
| Appearances linked to pinned commentary paragraphs | 138 |
| Historical identity equivalences claimed | 0 |
| Explicitly reviewed edition alignment | 1 |
| Fully verified complete books | 0 |
| Source-complete provisional full reader | 1 (JA28; four unresolved Sinhala readings) |
| Complete English narrative readers | 16 (JA28 + JA3 + JA1 + JA4 + JA5 + JA6 + JA7 + JA9 + JA10 + JA11 + JA12 + JA13 + JA14 + JA15 + JA16 + JA17, verified on both hosts) |
| Complete new Sinhala translation draft, not historic transcription | 15 (JA1 + JA3 + JA4 + JA5 + JA6 + JA7 + JA9 + JA10 + JA11 + JA12 + JA13 + JA14 + JA15 + JA16 + JA17) |
| Complete abridged entry with separate linked narrative | 1 (JA8; JA462 separately loaded, not indexed) |
| Indexed summary-only stories awaiting full reader upgrade | 13 (verified public release) |
| Indexed stories with independent editorial art (Site v76) | 30/30 (0 gaps among indexed stories) |
| Original JA28 Sinhala lines visually compared | 75/75 |
| Released source preparation awaiting proofreading | JA1 + JA3: 407 Sinhala OCR rows, 52 English paragraphs, 8 canonical Pāli lines |
| Released source-audit batch coverage (not reader-ready) | JA4 + JA5 + JA6: 588 further Sinhala OCR rows, 87 English paragraphs, 12 canonical Pāli lines, 15 nonverse keys |
| Cumulative visual audit coverage across twenty-one audited stories | 2,328 rows: 888 provisional lexical-support, 1,312 pending/uncertain, 88 non-narrative, 40 edition boundaries; 0 certified transcription rows |
| Cumulative exact witness checks across twenty-one audited stories | 342 English paragraphs, 88 canonical Pāli verse IDs, 118 nonverse IDs |
| JA4 visual triage (verified metadata release) | 314/314: 93 provisional, 209 uncertain, 10 nontext, 2 boundaries |
| JA5 visual triage (verified metadata release) | 116/116: 25 provisional, 86 uncertain, 3 nontext, 2 boundaries |
| JA6 visual triage (verified metadata release) | 158/158: 18 provisional, 136 uncertain, 2 nontext, 2 boundaries |
| JA7 visual triage (verified audit) | 74/74: 19 provisional, 51 uncertain, 2 nontext, 2 boundaries |
| JA8 visual triage (verified audit) | 27/27: 11 provisional, 13 uncertain, 1 nontext, 2 boundaries |
| JA9 visual triage (verified audit) | 70/70: 24 provisional, 36 uncertain, 8 nontext, 2 boundaries |
| JA10 visual triage (verified audit) | 82/82: 72 narrative pending (12 rows with 14 unaccepted proposed corrections), 8 nontext, 2 boundaries; 0 certified |
| JA11–JA13 visual triage (verified audit) | 453/453: 324 provisional lexical-support, 109 uncertain narrative, 14 nontext, 6 boundaries; 53 unaccepted proposals on 50 rows; 0 certified |
| JA14–JA16 visual triage (verified audit) | 255/255: 126 provisional lexical-support, 118 uncertain narrative, 5 nontext, 6 boundaries; 7 unaccepted proposals on 7 rows (five narrative, one title, one non-narrative header); 0 certified |
| JA17–JA19 visual triage (verified audit) | 146/146: 53 provisional lexical-support, 81 uncertain narrative, 6 nontext, 6 boundaries; 0 proposals recorded, 0 certified |
| JA20–JA22 visual triage (verified audit) | 226/226: 81 provisional lexical-support, 121 uncertain narrative, 18 nontext, 6 boundaries; 0 proposals recorded, 0 certified |
| JA1 full visual row triage (not reader) | 310/310 inspected; 89 provisional, 210 uncertain, 9 nontext, 2 edition boundaries; 0 certified |
| JA3 historic Sinhala visual comparison (not reader-ready) | 97/97 OCR rows inspected; 25 provisionally supported, 70 uncertain, 2 nontext; 0 certified transcription rows |

All 550 catalogue rows are discoverable, but only 30 can open a source-linked story. Catalogue titles are not interchangeable identity proof. The 84 strict title candidates are unverified and not published as verified crosswalks.

## Per-story verified counts
| Pāli story ID | Sinhala catalogue number | Pāli segments | Source receipts | Commentary appearances | Paragraph-pinned appearances |
|---|---:|---:|---:|---:|---:|
| ja1 | 001 | 4 | 3 | 3 | 3 |
| ja3 | 003 | 4 | 3 | 4 | 0 |
| ja4 | 004 | 4 | 3 | 5 | 5 |
| ja5 | 005 | 4 | 3 | 4 | 4 |
| ja6 | 006 | 4 | 3 | 4 | 4 |
| ja7 | 007 | 4 | 3 | 3 | 3 |
| ja8 | 008 | 4 | 3 | 3 | 3 |
| ja9 | 009 | 4 | 3 | 3 | 3 |
| ja10 | 010 | 4 | 3 | 4 | 4 |
| ja11 | 011 | 6 | 3 | 5 | 5 |
| ja12 | 016 | 4 | 3 | 4 | 4 |
| ja13 | 017 | 6 | 3 | 5 | 5 |
| ja14 | 018 | 4 | 3 | 4 | 4 |
| ja15 | 019 | 4 | 3 | 4 | 4 |
| ja16 | 020 | 4 | 3 | 5 | 5 |
| ja17 | 012 | 4 | 3 | 5 | 5 |
| ja18 | 021 | 4 | 3 | 4 | 4 |
| ja19 | 013 | 4 | 3 | 4 | 4 |
| ja20 | 022 | 4 | 3 | 5 | 5 |
| ja21 | 014 | 4 | 3 | 5 | 5 |
| ja22 | 023 | 4 | 3 | 5 | 5 |
| ja23 | 024 | 4 | 3 | 5 | 5 |
| ja24 | 015 | 4 | 3 | 5 | 5 |
| ja25 | 025 | 4 | 3 | 7 | 7 |
| ja26 | 026 | 4 | 3 | 9 | 9 |
| ja27 | 027 | 4 | 3 | 9 | 9 |
| ja28 | 028 | 6 | 3 | 5 | 5 |
| ja316 | 308 | 4 | 3 | 5 | 5 |
| ja407 | 396 | 4 | 3 | 3 | 3 |
| ja547 | 541 | 4 | 3 | 6 | 6 |

## Provenance and design review

- Sources: pinned canonical Pāli stanza references, bounded public-domain English commentary, the explicitly registered Sinhala catalogue, the 1928 facsimile and source-located review lines. See [Source register](SOURCE_REGISTER.md), [catalogue scope](CATALOGUE_SCOPE.md), [gold standard](PUSKOLA_GOLD_STANDARD.md), and [full-book preparation](FULL_BOOK_PREPARATION.md).
- Source evidence, commentary identifications, editorial summaries, illustrations and theme links are separate. No claims of actual historic identities or historical evidence from AI art.
- UI: [UI/UX review log](UI_UX_REVIEW_LOG.md), [heritage reader](HERITAGE_READER.md), [architecture](ARCHITECTURE.md), [ontology](ONTOLOGY.md).
- Live UI release: [PR #2](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/2), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51144733760), [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51144733796). 75 automated tests and real native browser checks; both live sites verified.
- [JA1 source audit](JA1_SOURCE_REVIEW.md): 8 pages inspected at 280 DPI, including the initial 18 selected checks and all 7 low-confidence rows; subsequent [complete row ledger](../packs/source-reviews/ja1-row-ledger.json) covers 310/310 rows (89 provisional, 210 uncertain, 9 nontext, 2 edition boundaries, zero certified). Exact preparation byte-for-byte replayed. Final specialist character-level adjudication remains outstanding; JA1 historical transcription remains unverified; the separate modern draft and English reader are now released. Three existing commentary actor roles now have exact paragraph pins (released and verified on both live sites).
- [JA3 visual source audit](JA3_VISUAL_AUDIT.md): exact 1928 PDF/OCR preparation independently reproduced byte-for-byte; 15 English paragraphs, four canonical verse lines and five nonverse keys independently reverified. All 97 prepared rows inspected at 280 DPI, but 70 high-confidence OCR rows are uncertain and 25 visually supported rows still require specialist confirmation. Two nontext rows remain preserved. JA3 historical transcription remains unverified; the separate modern draft and English reader are released.
- Remaining source work: finish the existing 29 source-text upgrades before adding new stories. Preserve source rights, exact passages, edition boundaries and any uncertainty; do not invent missing material.

## How to update this log

After every verified release, update the dashboard and per-story counts directly from the generated report and catalogue, reconcile QUALITY_METRICS.json, append a dated release entry (exact commit/PR, tests, deployment links, new story data or UX changes), and refresh README's snapshot. Only report source-complete or fully verified when the full_book_audit supports that claim; never equate a candidate build with deployed coverage. Keep historical entries in RUN_HISTORY.md and UI_UX_REVIEW_LOG.md. The [living UI/UX review log](UI_UX_REVIEW_LOG.md) contains the external AI review prompt.

### Release history
- 2026-12-22: 550-slot catalogue and heritage reader, 30 indexed stories and 520 queued; no corpus expansion.
- 2026-12-22: actual StPageFlip reader physics, warm day/night palette, Three.js hero and responsive navigation shipped. Source counts and evidence unchanged. Main 9303e86e5fb503e26178e8ab2f4f8c1c0941c6be, 75 tests, CI and both production endpoints verified.

**JA7–JA9 verified source-audit and citation-display release ([PR #8](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/8), not reader-ready):** [JA7](JA7_SOURCE_REVIEW.md), [JA8](JA8_SOURCE_REVIEW.md), [JA9](JA9_SOURCE_REVIEW.md) add 171 visually triaged rows: 54 provisional, 100 uncertain, 11 nontext, six edition boundaries; zero certified. Including prior JA1/3/4/5/6 audits, cumulative visual triage is 1,166 rows (304 provisional, 811 uncertain, 37 nontext, 14 boundaries), 169 English commentary paragraphs, 32 canonical Pāli verse and 41 nonverse IDs. All eight remain summary-only. One display-only JA7 locator correction (paragraph 11 to exact structured pin 12) changes no receipt hash or character scope.

**Run 2 verified UI release ([PR #14](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/14)):** no source, corpus or receipt changes. Story-specific illustration readiness is 1/30 (JA28, four existing artwork assets across six reading scenes); other 29 summary-only stories remain explicitly neutral-decorative, not source-complete or illustrated narratives. Future release readiness: [reader intake checklist](READER_INTAKE_CHECKLIST.md).

**Run 3 verified UI release ([PR #15](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/15)):** full 550 metadata rows in the new shelf/list and universe; 30 indexed, 520 queued, four exact bilingual editorial theme correspondences only across 12 stories, six headings unmapped, no source or receipt changes. 48 traditional-commentary stops across 28 stories, all existing source pins unchanged. Story-specific illustration readiness remains 1/30, not the separate unreleased 3/30 registry candidate.

**Living hardcover v44 verified release ([PR #16](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/16)):** native animated homepage book in both desktop/mobile, upright covers and compact universe. No source, report, uncertainty, receipt or artwork changes. 30 indexed, 520 waiting, 29 summary-only, one provisional full reader. Both hosts 43/43 URLs verified. Private source triage is not certification. Art remains 1/30 in production.

**Editorial artwork v45 (PR #17):** 7/30 actual story-specific art, six new images and two archival alternatives; 23 still lack individual artwork. All source and graph metrics unchanged, 29 summary-only, JA28 provisional full reader and four uncertainty flags retained. Both hosts 53/53 verified.

**Editorial artwork v46 (PR #18):** JA8 and JA9 two further images; 9/30 actual story-specific art, 21 gaps. All source and graph metrics unchanged, 29 summary-only, JA28 provisional full reader and four uncertainty flags retained. Both hosts 55/55 verified.

**Scholar Desk v47 (PR #19):** optional JA28 research and four flagged OCR line proofs; all source and graph metrics unchanged, 9/30 illustrated,29 summary-only, zero certified full books. Both hosts57/57 verified.

**Art v48:** JA10/11 released,11/30 illustrated,19 gaps. Source/graph/OCR unchanged, all 29 summary-only retained.

**Art v49:** JA13/14 released,13/30 illustrated,17 gaps. Source/graph/OCR unchanged, all 29 summary-only retained.

**Art v50:** JA15/16 released, 15/30 illustrated, 15 gaps. Both hosts verified 63/63 URLs; 118 tests, 56 native art cases and 8 Scholar cases. Source/graph/OCR unchanged, all 29 summary-only retained.

**Art v51:** JA17/18 released, 17/30 illustrated, 13 gaps. Both hosts verified 65/65 URLs; 119 tests, 64 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Art v52:** JA19/20 released, 19/30 illustrated, 11 gaps. Both hosts verified 67/67 URLs; 120 tests, 72 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Art v53:** JA21/22 released, 21/30 illustrated, nine gaps. Both hosts verified 69/69 URLs; 121 tests, 80 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Art v54:** JA23/24 released, 23/30 illustrated, seven gaps. Both hosts verified 71/71 URLs; 122 tests, 88 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Art v55:** JA25/26 released, 25/30 illustrated, five gaps. Both hosts verified 73/73 URLs; 123 tests, 96 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Art v56:** JA27/316 released, 27/30 illustrated, three gaps. Both hosts verified 75/75 URLs; 124 tests, 104 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Art v57:** JA407/547 released, 29/30 illustrated, sole JA12 gap. Both hosts verified 77/77 URLs; 125 tests, 112 native artwork cases and 8 Scholar cases. Source/graph/OCR unchanged, 29 summary-only retained.

**Metadata v58:** JA12 four existing actor paragraph receipts now live, total pinned 138/142; artwork 29/30 unchanged. No OCR, full-book, queue, new story or traditional thread changes.

**Art v59:** JA12 released; 30/30 indexed stories illustrated, 35 registry entries. No new text, story IDs, source receipts, OCR certification or queue advancement.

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

## Verified JA3 full-reader release — 24 December 2026

[Read the Golden Bowl / සේරිවාණිජ ජාතකය](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja3&lang=si#reader) · [Pages mirror](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja3&lang=si#reader) · [PR #38](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/38). Exact released code `f40336fbff6981d4d1c1f3c75013c74572e05448`, tree `49f9e11b41d627f6c970d79d0008f48549166360`. Site v60 deployed at 11:22 UTC; independently verified both hosts at 11:23 UTC.

- Complete public-domain 1895 English narrative (15 paragraphs) and separately labelled complete modern Sinhala translation **draft** (15 paragraphs); historical 1928 printed source remains link-only: 97 rows, 25 provisional, 70 uncertain, 2 non-text, 0 certified. No historic OCR text or facsimile republished. Four exact canonical Pāli stanza IDs and all source/graph receipts unchanged. Two previously verified editorial/archival illustrations reused.
- Data coverage: 30 indexed of 550, 520 queued; 2 complete English readers (JA28 and JA3), 1 provisional source-complete historic Sinhala reader (JA28), 1 modern Sinhala translation draft (JA3), 28 summary-only. Zero fully certified books. All 84 research-only title crosswalk candidates remain unpromoted.
- Quality: feature [CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51569962026) (verified retry job 159386451058), PR [CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51569970365), exact [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51573460419) and [Pages](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51573460390) green; 147/147 tests, 8 native reader combinations (1440/390 px × SI/EN × Day/Night), 4 JA3 native art cases, existing JA28 scholar/drag controls and all artwork assertions passed. The two prior failures were correctly fail-closed publisher bytes and an old hash-only native gesture fixture; the fresh document and actual pointer test remain mandatory.
- Release assets: 79 files / 9,059,789 bytes, no corpus/source mutation; inventory SHA-256 `95f0fd71f168bf0fe0146115d147afa89a5aebe461c9a26eb31ac734aad0bf15`. All 160 routes verified (Pages 80 exact; Site 78 exact and 2 strictly normalized hosting HTML, one canonical index alias); route proof SHA-256 `42c9cc56bd79511aedc595f5272556f7022a0782cac828f5ee14fe7dc7847d54`. Actual public reader in SI and EN on both hosts: page-turn, page counter, complete-narrative label, source separation and historical uncertainty notice; Site source drawer confirms all 97 historic rows and official source links. No claim of a certified Sinhala edition.
- Next: migrate JA28 and JA3 into a reusable, on-demand `web/data/books/{id}.json` reader loader with legacy aliases and unchanged source layers. Benchmark OCR preprocessing using 71 visually confirmed JA28 reference lines and four excluded unresolved lines, CER/WER and false-confidence review. Use the 29-story adjudication baseline (4,140 narrative rows, 2,180 uncertain, 52.66%) separately, with no extrapolation or automatic clearance. Then resume existing story readers one at a time; new catalogue ingestion remains paused.

## Verified reusable reader loader release — 24 December 2026 (Site v61)

[PR #40](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/40) · [Live Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) · [Pages mirror](https://dhammaatlas.github.io/jataka-knowledge-graph/).
Exact main `a069868eac44e4c81465696b588a79c9d070a076`, tree `13d9adb240b55a9ce8245e60e6a0ff1412338e27`. Site v61 source `a6a7826f87f0603f736f0d61a0d6de0cc239ac9b`, deployment `appgdep_6b2d148622108191a2e1934e6d144c19` succeeded at 12:48 UTC; both hosts verified at 12:51 UTC.

- One manifest-driven, hash-verified loader for every independently approved full reader. JA3 (31,196 bytes) and JA28 (68,862 bytes) now live under `web/data/books/`; original payload bytes unchanged. Old direct URLs are byte-identical generated compatibility aliases, not duplicate tracked source. Both reader layers, exact sources, images and all OCR flags retain their former provenance. See [loader contract](BOOK_LOADER.md).
- 152/152 unit tests, source verification, static build and all native browser gates passed: [feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51580052412), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51580058115), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51584285023) and [Pages](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51584284904). PR/Pages first attempts rejected intermittent unpinned JA547 publisher witnesses; exact retries (jobs 159430367323 / 159436499418) passed the unchanged gate. Earlier browser fixture order was corrected without weakening the fresh default-language gate.
- Actual native 1440/390: zero reader-payload requests at home or on summary-only JA1, one canonical request per chosen JA3/JA28, zero language-switch/reopen requests, byte-exact legacy aliases; deliberate 503 is rejected before display, visible retry succeeds (two canonical requests), no JS errors. Existing animated page-turn, theme, provenance and 16 SI/EN × Day/Night reader cases pass.
- 83 static files / 9,169,433 bytes (v60: 79 / 9,059,789; +109,644 bytes, of which 100,058 are compatibility aliases). Startup `stories.json` is unchanged (303,607 bytes). 168 actual public routes verified: Pages 84 exact; Site 82 exact + 2 strictly normalized observed hosting HTML, including one canonical index alias. Inventory SHA-256 `a5e1ee2e7603a3cc0d18317dfb71464c5829f3c0252d48cf8753a78e46ed4fa9`; Pages route proof `ad32b2cadc0d2f6b2d73274ca2900e40976b34f0150d9a3b42b163234f62a471`; Site route proof `758b59699431b7e1d8581fae7b723fa141ef5f7d494973eebff2e8dbb3780506`. Actual managed public browser verified JA3 and JA28 on both hosts, English/Sinhala, correct ready book and no overflow. The direct external headless browser probe timed out and is not counted as a pass.
- Source report SHA remains `eb3671e5285da72d4760fb229e2d988c4345a42065c281ba504dec14558c981c`. 30 indexed identities / 520 queued; two complete English editions, one new Sinhala draft, one provisional historic Sinhala reading, 28 summary-only, zero certified complete books. No title candidate promotion or newly published source text.

### JA28 OCR benchmark (research only)

The [reproducibility report](OCR_PREPARATION_BENCHMARK.md) records 71 visually compared reference lines (4 held-out unresolved), 4,238 NFC codepoints and 660 words. Two independent 284-row variant runs agreed on every non-timing record. Raw aligned grayscale CER/WER **30.1557% / 90.1515%**; contrast 30.1085% / 90.3030%; geometry 30.0849% / 90.6061%; adaptive 32.2558% / 95.0000%, with a new high-confidence mismatch. No variant improved both metrics, so none is adopted. The distinct review-status baseline remains 2,180 / 4,140 narrative rows (52.66%), not an OCR accuracy measurement. No uncertain line or source layer is changed. Five benchmark unit tests passed; source/model/row pins are mandatory. Next: upgrade previously indexed JA1 and remaining eligible readers one at a time, preserving source rights and identity separation; 84 strict-title candidates remain staged.


**Verified JA1 reader upgrade:** [JA1 full reader candidate](JA1_READER.md), complete English and separate modern Sinhala draft. No source flags have been cleared, and existing historic source remains link-only. Both public hosts verified; see the coverage table above.

## Verified JA1 complete-reader release — 2026-12-24T14:25:45.679118+00:00 (Site v62)

[PR #42](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/42) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51602788234) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51602788308) · [Sinhala reading](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja1&lang=si#reader) · [Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja1&lang=si#reader). Code `2da30fdfa7dc93f6702213c3a841b970a5d52eae` / tree `96a183b61a929aac56238fe846df41221b854523`. Site source `29165c1cf424c8d7b6bc7bd0e1a2c67e38d723e7`; deployment `appgdep_6b2d2ad9a9a48191aeb50782487fe4a1`.

- Two independent AI editorial reviews: 37 complete 1895 public-domain archive paragraphs, 37 modern Sinhala draft paragraphs, all exact source fingerprints; 4 selected canonical Pāli lines. Historic source link-only, 310 reviewed rows, 89 provisional, 210 uncertain, 9 nontext, 2 boundaries, zero certified. No prologue invention, no altered OCR flags; existing art and graph receipts unchanged.
- Local 155/155 Node checks (fresh JA12 witness) and 5/5 OCR benchmark tests; exact source verification and build; final feature and PR plus main/native and Pages checks green. Actual native 8/8 JA1 reader cases, exact SI/EN text on 1440/390 day/night, no overflow, min contrast 13.429, no JS errors. Lazy loader cold0/summary0/language0, selected JA1/JA3/JA28 one request each, retry 2, identical canonical aliases. Existing full reader art-source note retained.
- Static 85 files / 9,329,436 bytes, 172 public route responses accounted (Pages 86 exact; Site 84 exact, 2 recognized host HTML suffix; 1 index alias). Both actual public JA1 language modes verified. Startup stories.json and JA3/JA28 bytes unchanged. Report `e67614c3af7b28ea2940241077f554b3d507add78a469d9eb49d57f59dfaee99`; inventory `2469c68d3471503130467d1ac63b3a31b4bec8c75adc100370adbb8fba04ad7c`.
- Coverage: 30 indexed / 550, 520 awaiting crosswalk/ingestion, 30/30 illustrated; 3 complete English readers, 2 modern Sinhala drafts, 1 source-complete provisional historic Sinhala reader, 27 summary-only readers, zero fully certified. 84 staged title-match candidates unpromoted. Next existing summary-only story eligible by source review, not bulk candidate promotion.

## Verified JA4 complete-reader release — 2026-12-24T15:58:54.408379+00:00 (Site v63)

[PR #43](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/43) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51617951148) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51617951098) · [Sinhala reading](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja4&lang=si#reader) · [Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja4&lang=si#reader). Code `d36ea344122aff7e15aa04b9c4fe77b0da97fb69` / tree `79a50e30445246afb1af4189c5c84d479bf66903`. Site source `ba08cb5f922f457772d71aebac93e7202511b9b7`; deployment `appgdep_6b2d409a607c81918337e6d042be644e`.

- All 47 exact 1895 public-domain English paragraphs, 47 independently AI-reviewed modern Sinhala draft paragraphs, 4 selected exact canonical Pāli lines. Historic source link-only: 314 reviewed rows, 93 provisional, 209 uncertain, 10 non-text, 2 boundaries, zero certified. Existing artwork, story identities, graph edges and historic OCR flags unchanged.
- 157 local Node checks (fresh JA12 witness), 5 OCR tests, exact source, build, feature, PR, main/native and Pages success. Native 8/8 JA4 EN/SI reader cases (1440/390, day/night), exact text, no overflow, min contrast 13.429; lazy loader cold/summary/language zero unwanted payloads, one per JA1/JA3/JA4/JA28, exact aliases and retry proof.
- Static 87 files / 9,507,122 bytes; 176 public route responses accounted (Pages 88 exact; Site 86 exact, 2 strict recognized host HTML suffix; 1 index alias). Actual public JA4 Sinhala/English and prior reader checks verified. Startup stories.json, JA1/3/28 and artwork remain byte-identical. Report `0d078a5f8bf01aced22df57927ca8fa947f7e01bef7c7ab220398eaf018ae4ef`; inventory `81f064350d72c2ec4e97fd0b32620b7e61e0efba22448aaebb0f4665664638b2`.
- Coverage: 30 indexed / 550, 520 awaiting crosswalk/ingestion; 30/30 illustrated; 4 complete English readers, 3 modern Sinhala drafts, 1 source-complete provisional historic reader, 26 summary-only, zero fully certified. 84 title-match candidates staged only.

## Verified JA5 complete-reader release — 2026-12-24T17:19:38.120862+00:00 (Site v64)

[PR #44](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/44) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51628917497) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51628917502) · [Sinhala reading](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja5&lang=si#reader) · [Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja5&lang=si#reader). Code `7ac92299d1a3ce6c192efc3de8195061bd19f4e0` / tree `d141243ef07cd4d4d9d66916da059e3034c295d4`. Site source `01f084a1b0cfe66e28df9e4f78b7fb7cdda4cea8`; deployment `appgdep_6b2d534e141c8191a6558687be7f4094`.

- All 17 exact 1895 public-domain English paragraphs, 17 independently AI-reviewed modern Sinhala draft paragraphs, 4 selected exact canonical Pāli lines. Historic source link-only: 116 reviewed rows, 25 provisional, 86 uncertain, 3 non-text, 2 boundaries, zero certified. Existing artwork, story identities, graph edges and historic OCR flags unchanged.
- 159 local Node checks (fresh JA12 witness), 5 OCR tests, exact source, build, feature, PR, main/native and Pages success. Native 8/8 JA5 EN/SI reader cases (1440/390, day/night), exact text, no overflow, min contrast 13.429; lazy loader cold/summary/language zero unwanted payloads, one per JA1/JA3/JA4/JA5/JA28, exact aliases and retry proof.
- Static 89 files / 9,577,435 bytes; 180 public route responses accounted (Pages 90 exact; Site 88 exact, 2 strict recognized host HTML suffix; 1 index alias). Actual public JA5 Sinhala/English and prior reader checks verified. Startup stories.json, JA1/3/4/28 and artwork remain byte-identical. Report `8715e7eecf66a41f9685187031d19c4eccb768630336f1750ab335c176b4bbe6`; inventory `b7a7fd8ca874b3a4da1f195d8b17d4edb3485ae29587aa1a6406d4109138634c`.
- Coverage: 30 indexed / 550, 520 awaiting crosswalk/ingestion; 30/30 illustrated; 5 complete English readers, 4 modern Sinhala drafts, 1 source-complete provisional historic reader, 25 summary-only, zero fully certified. 84 title-match candidates staged only.

## Verified JA6 complete-reader release — 2026-12-24T18:25:03.524322+00:00 (Site v65)

[PR #45](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/45) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51641961199) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51641961185) · [Sinhala reading](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja6&lang=si#reader) · [Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja6&lang=si#reader). Code `ba02d2f41561271814ec4e3dc61b52f40122d9ed` / tree `3663d124cbdce5baa5c248caf968ed9930c7e1dc`. Site source `3a9a8f84c50369216252fdf18158cb9e5b32d1b8`; deployment `appgdep_6b2d632817108191a884e8615ec1224f`.

- All 23 exact 1895 public-domain English paragraphs, 23 independently AI-reviewed modern Sinhala draft paragraphs, 4 selected exact canonical Pāli lines. Historic source link-only: 158 reviewed rows, 18 provisional, 136 uncertain, 2 non-text, 2 boundaries, zero certified. Existing artwork, story identities, graph edges and historic OCR flags unchanged.
- 161 local Node checks (fresh JA12 witness), 5 OCR tests, exact source, build, feature, PR, main/native and Pages success. Native 8/8 JA6 EN/SI reader cases (1440/390, day/night), exact text, no overflow, min contrast 13.429; lazy loader cold/summary/language zero unwanted payloads, one per JA1/JA3/JA4/JA5/JA6/JA28, exact aliases and retry proof.
- Static 91 files / 9,672,975 bytes; 184 public route responses accounted (Pages 92 exact; Site 90 exact, 2 strict recognized host HTML suffix; 1 index alias). Actual public JA6 Sinhala/English and prior reader checks verified. Startup stories.json, JA1/3/4/5/28 and artwork remain byte-identical. Report `d181ecf595c84d0e7cb2390a5c524ae928573067ec1e08185aaaa3a2daf2acc8`; inventory `9d5a37597dadee51b5d10c55ceb7054caac4859110e7ee7b4b1b91eb927bd6a9`.
- Coverage: 30 indexed / 550, 520 awaiting crosswalk/ingestion; 30/30 illustrated; 6 complete English readers, 5 modern Sinhala drafts, 1 source-complete provisional historic reader, 24 summary-only, zero fully certified. 84 title-match candidates staged only.

## Verified JA7 complete-reader release — 2026-12-24T19:22:39.942Z (Site v66)

[PR #46](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/46) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51650964091) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51650964076) · [Sinhala reading](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja7&lang=si#reader) · [Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja7&lang=si#reader). Code `fc997915c4f887d3b20d6f5dd664c3f9ce6804f4` / tree `242759192d706d117c49adea252e840260b202e9`. Site source `3839871d39fa055d9a2b2b398c0480840f626ba9`; deployment `appgdep_6b2d70b1d11081919943032dbeab1d86`.

- All 14 exact 1895 public-domain English paragraphs, 14 independently AI-reviewed modern Sinhala draft paragraphs, 4 selected exact canonical Pāli lines. Historic source link-only: 74 reviewed rows, 19 provisional, 51 uncertain, 2 non-text, 2 boundaries, zero certified. Existing artwork, story identities, graph edges and historic OCR flags unchanged.
- 164 local Node checks (fresh JA12 witness), 5 OCR tests, exact source, build, feature, PR, main/native and Pages success. Native 8/8 JA7 EN/SI reader cases (1440/390, day/night), exact text, no overflow, min contrast 13.429; lazy loader cold/summary/language zero unwanted payloads, one per JA1/JA3/JA4/JA5/JA6/JA7/JA28, exact aliases and retry proof; JA7 family excerpt default fetches zero, explicit opt-in one payload, return/direct-query safe.
- Static 93 files / 9,726,673 bytes; 188 public route responses accounted (Pages 94 exact; Site 92 exact, 2 strict recognized host HTML suffix; 1 index alias). Actual public JA7 Sinhala/English and prior reader checks verified. Startup stories.json, JA1/3/4/5/6/28 and artwork remain byte-identical. Report `50e63c33ca2ff544dad3f64e308f118de709b7531d74d30d880229dba544c14c`; inventory `afdbd0a09f055de8557f1da3a2bbc6f078e7defc156755f702b15d8bc84d90eb`.
- Coverage: 30 indexed / 550, 520 awaiting crosswalk/ingestion; 30/30 illustrated; 7 complete English readers, 6 modern Sinhala drafts, 1 source-complete provisional historic reader, 23 summary-only, zero fully certified. 84 title-match candidates staged only.

## Verified JA8 abridged reader and separate JA462 linked source — 2026-12-24T20:49:35.057318+00:00 (Site v67)

[PR #47](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/47) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51661232312) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51661232343) · [JA8 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja8&lang=si#reader). Code `5b5c855413876422ad9dda332ecf3497efae4172` / tree `bd397bb8febe8e065f726517b5ea18f415ebab05`. Site source `c6432e186c4b26eceea3d8af2366a3bf0242e9d6`; deployment `appgdep_6b2d84ea919c8191bb1302e9a240f951`.

- Five exact Chalmers 1895 abridged-entry English paragraphs and independently AI-reviewed five modern Sinhala draft paragraphs; selected four exact JA8 canonical Pāli lines. Historic 27 reviewed rows, 11 provisional, 13 uncertain, one nontext, two boundaries, zero certified, link-only.
- Separately pinned W. H. D. Rouse 1901 Vol IV JA462 source: 23 exact English and 23 independent modern Sinhala draft paragraphs; 23 exact hash bindings, no material errors in independent review; no human certification. JA8 explicitly cross-references the same incidents, different stanzas. The two stories, text, edition and graph identities are never merged. Explicit lazy disclosure; before open zero appendix fetches, one after open, language/theme continuity, source link and retry.
- 175 local Node checks, 5 OCR tests, 8/8 primary native EN/SI × 1440/390 × day/night, 8/8 linked appendix with every paragraph exact, AA contrast and zero overflow. Exact source, feature, PR, main native and Pages passed.
- Hosted illustration smoke initially rejected JA8's accurate abridged label because the generic test expected a complete underlying story. Corrected exact EN/SI scope/CTA assertions, verified separate closed JA462 disclosure and added the existing 8-case linked-reader smoke to CI. All 116 original artwork cases retained; no source, reader bytes or verification gate changed. Initial publisher-witness transport failure separately documented; no relaxation of SHA checks.
- Static 97 files / 9,805,694 bytes; 196 routes: Pages 98 exact, Site 96 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `d68b46b3d21cab49be72684f26cf96373af814c45037028f54b58b35f584d052`, inventory `c5ee18d5f3ca4c0ffab91ef3a2792e101e1ac319a806af3de5f6cdc17c039dd4`.
- Coverage: 30 indexed/illustrated, 7 complete underlying English readers, 6 complete modern Sinhala drafts, 1 historic provisional reader, **1 complete abridged entry and modern draft + 1 separately sourced linked narrative**, 22 summary-only, 520 queued, 84 staged unpromoted, zero certified. JA462 is not a 31st indexed story. No changes to old reader payloads, artwork, source graph or OCR flags.

## Verified JA9 Makhādeva reader — 2026-12-24T21:58:49.892035+00:00 (Site v68)

[PR #48](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/48) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51672511921) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51672512012) · [JA9 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja9&lang=si#reader). Code `3bd42f62d0fe2ad5c94405405ff7264fcb7d408a` / tree `6d0cfa22e5de366f95dbd96a03da032f7ed28fb0`; Site source `20b83c5822462d79bc31afef6a998446531aad40`, deployment `appgdep_6b2d953819bc81918d4e5ec2973f0cac`.

- 11 exact Chalmers 1895 English paragraphs, 11 independently AI-reviewed new Sinhala draft paragraphs (three minor amendments rechecked, zero material errors found), four separate canonical Pāli verse segments. The Chalmers English rendering in paragraph 9 is distinct from the canonical stanza; extraordinary lifetimes and traditional identifications retained as commentary narrative.
- Historic Sinhala PDF 96:28–98:14 link-only: 70 reviewed rows, 24 provisional,36 uncertain,8 nontext,2 boundaries,0 certified. Existing artwork paragraph5 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 177 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night exact recombined text, minimum contrast13.4286 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 99 files / 9,854,134 bytes; 200 routes: Pages 100 exact, Site 98 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `a0d16f38016ffca1502fe277cc235efe0b8612336dd0d5b6173dde15e55d01a3`, inventory `1ece2c746049d9a7f00da2f54eebe743663cc6760f1438e25d2b0eb2d0bdebb1`.
- Coverage: 30 indexed and illustrated, 8 complete English underlying narratives, 7 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 21 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA10 Sukhavihāri reader — 2026-12-24T22:58:56.767629+00:00 (Site v69)

[PR #49](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/49) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51680714027) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51680714184) · [JA10 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja10&lang=si#reader). Code `6f0fba5b11640f41b8ca1c6a3f0b791e5a4cf373` / tree `889700de17425b881a4e882db1236ec17118bb6d`; Site source `42434744ead0f4c1340e63649afe39ff42e3cbd3`, deployment `appgdep_6b2da3354e68819181d3fac1cc352eb7`.

- 14 exact Chalmers 1895 English paragraphs, 14 independently AI-reviewed new Sinhala draft paragraphs (five conservative clarifications rechecked, zero material errors found), four separate canonical Pāli verse segments. The Chalmers English rendering in paragraph 12 is distinct from the canonical stanza; attainments and rebirth and traditional identifications retained as commentary narrative.
- Historic Sinhala PDF 98:16–100:14 link-only: 82 reviewed rows, 0 provisional,72 uncertain,8 nontext,2 boundaries,0 certified. Existing artwork paragraphs8,10,11 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 179 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night exact recombined text, minimum contrast13.4286 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 101 files / 9,909,789 bytes; 204 routes: Pages 102 exact, Site 100 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `bdc0cfdfbb6a3d40d49991803ac3cdffaae7a72df940e5e6e9a20adf1b81fb24`, inventory `fcb4123176c8aeaa691a7a7437d6b6d1ddc4df78e04419a7f0ee555ab52d4273`.
- Coverage: 30 indexed and illustrated, 9 complete English underlying narratives, 8 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 20 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA11 Lakkhaṇa reader — 2026-12-24T23:57:00Z (Site v70)

[PR #50](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/50) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51688704600) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51688704602) · [JA11 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja11&lang=si#reader). Code `0c9b96221def596d74f0e8490fcbdaec2ec2803f` / tree `61dc1468266851f9707dc8cb9e782195c560a651`; Site source `6a7a8f12fdd92b36f1dd5717ba637bf053503c10`, deployment `appgdep_6b2db1156e588191a70270ed74fc01c5`.

- 14 exact Chalmers 1895 English paragraphs, 14 independently AI-reviewed new Sinhala draft paragraphs (five conservative fidelity corrections rechecked, zero material errors found), six separate canonical Pāli verse segments. The Chalmers English rendering in paragraph 12 is distinct from the canonical stanza; the schism narrative, rebirth and traditional identifications retained as commentary narrative.
- Historic Sinhala PDF 100:15–102:28 link-only: 91 reviewed rows, 59 provisional,27 uncertain,3 nontext,2 boundaries,0 certified; all 86 narrative rows pending. Existing mural paragraph10 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 181 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night exact recombined text, minimum contrast13.4286 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 103 files / 9,967,974 bytes; 208 routes: Pages 104 exact, Site 102 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `cebba01ab64b5a2af26641e87e6696794e9e1bc8435429bea3c3527e84b76c5b`, inventory `fbb482edc16dc8c18f6a9680bfb566377792d9b925005d1b6350b5fb6bc3b760`.
- Coverage: 30 indexed and illustrated, 10 complete English underlying narratives, 9 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 19 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA12 Nigrodhamiga reader — 25 December 2026 01:26 UK (Site v71)

[PR #51](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/51) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51698234574) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51698234497) · [JA12 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja12&lang=si#reader). Code `751fefd0d05d8f2e41102327ad27ec3744eb7e97` / tree `383b9d33caea4c99b880f342c7a8bf17ef7b3fe0`; Site source `fc47be262ac6d41985f2a085db5ea3684aea76a5`, deployment `appgdep_6b2dc5af58488191b7ff70a8b5f26a1b`.

- 34 exact Chalmers 1895 English paragraphs, 34 independently AI-reviewed new Sinhala draft paragraphs (two material and seven clarity amendments, zero remaining material errors found), four separate canonical Pāli lines. Paragraph30 English rendering and traditional commentary remain distinct; family excerpt and explicit opt-in.
- Historic Sinhala PDF 102:31–109:36 link-only: 296 reviewed rows, 214 provisional,72 uncertain,8 nontext,2 boundaries,0 certified; all 286 narrative rows pending and 29 proposals unaccepted. Existing mural paragraph23 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 183 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night exact recombined text, minimum contrast13.4286 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 105 files / 10,112,412 bytes; 212 routes: Pages 106 exact, Site 104 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `53b3daa4a9cdf4b97dfe6bc559d5aa05aee4eb3910f8f77e03e4062cd8883101`, inventory `ec130fd1f9c0cfc5cec8bf6b94b874613c57b3e2d2b82a7dd9d9b4f42ed57629`.
- Coverage: 30 indexed and illustrated, 11 complete English underlying narratives, 10 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 18 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA13 Kaṇḍina reader — 2026-12-25T02:47:49.182853+00:00 (Site v72)

[PR #52](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/52) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51709594865) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51709594774) · [JA13 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja13&lang=si#reader). Code `072d017fc4603ebb5f6aff0375ec8c453bf652de` / tree `af76f9cb1c7deb62c1ee444008b58757c5db17bd`; Site source `210be3e166b3c1826fa6feaa3545dc3f2276f017`, deployment `appgdep_6b2dd9054e588191a63e7a38ba928052`.

- 11 exact Chalmers 1895 English paragraphs, 11 independently AI-reviewed new Sinhala draft paragraphs (six minor improvements in five paragraphs, zero material errors found in final review), six separate canonical Pāli lines. Paragraph7 English rendering and traditional commentary remain distinct; paragraphs2/10 editorial notes retained, family excerpt and explicit opt-in.
- Historic Sinhala PDF 110:2–111:22 link-only: 66 reviewed rows, 51 provisional,10 uncertain,3 nontext,2 boundaries,0 certified; all 61 narrative rows pending and 10 proposals unaccepted. Existing mural paragraphs3–4 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 185 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night exact recombined text, minimum contrast13.4286 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 107 files / 10,162,168 bytes; 216 routes: Pages 108 exact, Site 106 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `f9cf38004f2b1bd23ea39473a189f0a945219437760fc8ee9c813033abdaf944`, inventory `cb9b30941a2ee2d0b1a0f560b64951ef600da38713d85b181cad9d9587f8b095`.
- Coverage: 30 indexed and illustrated, 12 complete English underlying narratives, 11 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 17 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA14 Vātamiga reader — 2026-12-25T04:18:36.245948+00:00 (Site v73)

[PR #53](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/53) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51720297195) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51720297209) · [JA14 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja14&lang=si#reader). Code `8f522905fb1745a76d29c8adcc4ab41d14a6045e` / tree `e8a3a808628ae1e7cdc3102ce21ea0efdb3682ed`; Site source `dc9787ed2c6942195acc1a51013bd87bab7f1ff8`, deployment `appgdep_6b2dee554df481918d22f9084f50e1ac`.

- 16 exact Chalmers 1895 English paragraphs, 16 independently AI-reviewed new Sinhala draft paragraphs (six minor improvements in five paragraphs, zero material errors found in final review), four separate canonical Pāli lines. Paragraph 14 English rendering and canonical Pāli remain distinct; archive “hound by the bonds” and “At borne” preserved, contextual Sinhala reading separately disclosed. Family excerpt and explicit opt-in.
- Historic Sinhala PDF 111:25–113:40 link-only: 100 reviewed rows, 66 provisional,29 uncertain,3 nontext,2 boundaries,0 certified; all 95 narrative rows pending and 7 proposals unaccepted. Existing mural paragraphs13 and15 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 188 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night exact recombined text, minimum contrast >= 4.5 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 109 files / 10,231,252 bytes; 220 routes: Pages 110 exact, Site 108 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `aecc339987d9c8aff9079a3e82ffe6b5a934ef827c805e5275b67b3633cfc9bb`, inventory `c65661ef9459ca362431125de9cea30816fbe14901a2940088b90eb005e6f58c`.
- Coverage: 30 indexed and illustrated, 13 complete English underlying narratives, 12 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 16 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA15 Kharādiya reader — 2026-12-25T05:24:31.669572+00:00 (Site v74)

[PR #54](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/54) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51730304824) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51730304815) · [JA15 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja15&lang=si#reader). Code `3cf376664c41f9c4807a0212b4edb97021967421` / tree `48eb751041b21ea02a307fbbf2c8be98512443b0`; Site source `2153639de7638534e191154c5ee6e4b91cae1dc8`, deployment `appgdep_6b2dfdd2416c81918bd863ae8c323d7b`.

- 8 exact Chalmers 1895 English paragraphs, 8 AI-reviewed new Sinhala draft paragraphs, four separate canonical Pāli lines. Paragraph 6 English rendering (including seven tricks) and canonical Pāli remain distinct. Family excerpt and explicit opt-in.
- Historic Sinhala PDF 114:0–114:34 link-only: 35 reviewed rows, 13 provisional,19 uncertain,1 nontext,2 boundaries,0 certified; all 32 narrative rows pending and no proposals. Existing mural paragraph 4 and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- 190 Node checks, 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night family gate and reader state, minimum contrast >= 4.5 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 111 files / 10,265,497 bytes; 224 routes: Pages 112 exact, Site 110 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `0a810f9bb2dd011dd35121dee920136b75fa62399fbfc682a89b1e285e55defc`, inventory `22fe1e5ecfd93a51910189f853bd466381eb85ed6ff91c3e9cfe60728a8c1273`.
- Coverage: 30 indexed and illustrated, 14 complete English underlying narratives, 13 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 15 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA16 Tipallatthamiga reader — 2026-12-26T17:07:33.861722+00:00 (Site v75)

[PR #55](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/55) · [Transport fix PR #56](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/56) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51978740277) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51978740267) · [JA16 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja16&lang=si#reader). Code `c6656d4bce4f89217f54ad4306ee666e0d834534` / tree `05bd97c8ebc7449391d048c5675e9c5c72f879bb`; Site source `cb7fb0fc1e85b626081dcbb64e597169a06e8f97`, deployment `appgdep_6b2ff38a5a94819189580389842a00f3`.

- 16 exact Chalmers 1895 English paragraphs, 16 AI-reviewed new Sinhala draft paragraphs, four separate canonical Pāli lines. Paragraph 13 English rendering (including six tricks) and canonical Pāli remain distinct. Family excerpt and explicit opt-in.
- Historic Sinhala PDF 115:0–117:41 link-only: 120 reviewed rows, 47 provisional,70 uncertain,1 nontext,2 boundaries,0 certified; all 117 narrative rows pending and no proposals. Existing mural paragraph 15 (source pins 11 and 15) and original source/graph/OCR records unchanged. No new indexed title or early crosswalk promotion.
- Source transport PR #56 added standard MIME negotiation and quote-free response status/type/length/hash/title diagnostics for the same official URLs. All original witness pins, negative control stanzas, source hashes and gate semantics unchanged. The earlier JA547 hosted retrieval failure was not treated as source proof.
- 198 local Node checks (hosted 197 pass plus one optional snapshot test skipped), 5 OCR tests, 8/8 native EN/SI ×1440/390 ×day/night family gate and reader state, minimum contrast >= 4.5 and no overflow; full hosted legacy and lazy-load gates passed. Both public hosts verified.
- Static 113 files / 10,344,007 bytes; 228 routes: Pages 114 exact, Site 112 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `d2e6481cf0b6b80ad4fcd3b566fca6558c8ec3eae60695a9cd6d4e7ffe7922f0`, inventory `0128d96ba7851702d5c12c2e09a5efb10bde2dabc2e023af97a74160aa6d2eff`.
- Coverage: 30 indexed and illustrated, 15 complete English underlying narratives, 14 complete modern Sinhala drafts, 1 historic provisional full reader, 1 abridged JA8 + separate JA462, 14 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

## Verified JA17 Māluta reader — 2026-12-26T18:51:57.874435+00:00 (Site v76)

[PR #57](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/57) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51989817048) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51989817050) · [JA17 reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja17&lang=si#reader). Code `9c814f4c02da111944e7f7d56fafd5f9f54cdb46` / tree `9879414ba7d342ab469a0449eadf203773448301`; Site source `6eaaefe505f8ff2bfd5b20ea0b9d311bbf6e1b6b`, deployment `appgdep_6b300c3cefec8191aeb88c6d817464d3`.

- Eight exact Chalmers 1895 English paragraphs, eight independently AI-reviewed new Sinhala draft paragraphs, four separate canonical Pāli lines. Canonical JA17 and Sinhala catalogue slot 012 remain distinct. English rendering at paragraph 6 remains distinct from Pāli; no new historical identifications.
- Historic Sinhala PDF 118:0–118:40 link-only: 41 reviewed rows, 15 provisional, 21 uncertain, 3 nontext, 2 boundaries, zero certified. All 36 narrative rows remain pending; no proposals accepted. Existing reconciliation mural and five pinned character appearances unchanged. No new indexed title or crosswalk promotion.
- 200 local Node checks passed (zero skips); 8/8 actual native EN/SI ×1440/390 ×day/night reader combinations, min contrast 13.4286 and no overflow. Full desktop/mobile lazy-loading regression passed; original source, prior reader and family disclosure gates preserved. Both public hosts verified.
- Static 115 files / 10,385,178 bytes; 232 routes: Pages 116 exact, Site 114 exact + 2 strictly recognized host HTML suffix; 1 index alias. Report `7c53947d9bdf6cac6404eebe887679933f343c485832ac9ca677dec75aa6521d`, inventory `6d3be8f75cbb450bf5e07765ac98fd5542756d973f26f225d2e19ad832ce96d0`.
- Coverage: 30 indexed and illustrated, 16 complete English underlying narratives, 15 complete modern Sinhala drafts, one historic provisional full reader included in English count, one abridged JA8 + separate JA462, 13 summary-only, 520 queued and 84 staged unpromoted; zero certified. No prior reader bytes or source flags changed.

### Verified reader audit cleanup — Site v77

[Normalized reader audit and JA10 diagnostic](READER_AUDIT_SCHEMA.md). Released 1 January 2027 as Site v77 from verified code `64c4083c19aaca1f657205607ac1dab3b6944a6a` via [PR #60](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/60). All 142/142 traditional commentary appearances have paragraph pins; 30 normalized reader records, 17 full/abridged lazy payloads and 13 summary-only. JA10 remains 0 provisional, 72 uncertain and 0 certified; no new title or historical identification. [Main verification](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/53061729542) passed its unchanged rerun (203 passed, one optional skip; complete desktop/mobile native smoke). 121 static files (10,491,588 B); 366 actual route checks across ChatGPT Site, Pages and Firebase: 364 byte-exact and two strictly recognized host-only HTML suffixes. One stale rollout response was rechecked byte-exact on the ordinary route. The custom-domain workflow succeeded; independent custom-host readback remains unverified.
