# Jātaka Cosmos · පන්සිය පනස් ජාතක කතා

A Sinhala-first explorer for discovering Jātaka stories, exploring story characters, and reading the underlying sources. Traditional Sinhala catalogue numbers are kept separate from Pāli edition identifiers. Canonical Pāli verses, public-domain English commentary editions, the Sinhala catalogue, and newly written reading summaries are visibly distinguished.

[Live ChatGPT Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) · [GitHub Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/) · [AI review log](docs/UI_UX_REVIEW_LOG.md) · [Full UI/UX review pack](docs/FULL_UI_UX_REVIEW_PACK.md) · [Staged roadmap](docs/ROADMAP.md) · [Data coverage dashboard](docs/DATA_COVERAGE.md) · [Per-story loader architecture](docs/BOOK_LOADER.md)

## Current verified public coverage (24 December 2026) (Site v60)

| Metric | Coverage |
|---|---:|
| Catalogue titles | 550 |
| Verified story identities | 30 (5.45%) |
| Queued catalogue slots | 520 |
| Exact Pāli segments / pinned source receipts | 126 / 90 |
| Story-scoped commentary appearances / paragraph pinned | 142 / 138 |
| Fully verified complete books | 0 |
| Source-complete provisional historical Sinhala reader | 1 (JA28) |
| Complete English edition / new complete Sinhala translation draft | 2 / 1 (JA3) |
| Summary-only readers | 28 |

**Reader release scope:** JA3 adds the entire 1895 English edition (15 paragraphs) and a new, separately labelled Sinhala translation draft (15 paragraphs), not the 1928 Sinhala text. All 70 unresolved historic OCR rows remain flagged; the old source is link-only. JA28’s original source/facsimile and four unresolved readings are unchanged. The JA3 reader is verified live on both public hosts (Site v60; see release record below).

The [data coverage log](docs/DATA_COVERAGE.md) contains all 30 per-story rows, source scope and progress. Catalogue titles are not verified narratives.

The manuscript reader includes real StPageFlip page-curl physics, a centered responsive page stage, measured automatic pagination, dual-language navigation, warm heritage day/night styling and a real Three.js story cosmos with a keyboard-accessible 2D fallback. Source receipts, story/character/virtue filters and local bookmarks remain available. The production build checks report totals against the corpus, then copies the exact verification report into the public bundle. Appearance links are commentary-scoped; theme links are editorial navigation, not historical identifications or proven doctrinal causality.

```sh
npm test
npm run build
python3 -m http.server --directory dist 4173
```

Open the localhost address printed by Python. Static assets use relative URLs; deploy `dist/` only after testing, without posting raw source snapshots. No npm installation required for the static build; the local MIT-vendored renderer and page-turn library need no paid services, tracking or sign-in. Bookmarks and preferences stay on the device.

```text
Reviewed source register -> Versioned story data -> Verify shape + scope -> Static build
                                      |-> Story search + bilingual reader
                                      |-> Keyboard-accessible appearance graph
```

See [Architecture](docs/ARCHITECTURE.md) and [Ontology](docs/ONTOLOGY.md). This is a 550-title verified catalogue-metadata index with a 30-story source-linked selection, not a complete independently translated corpus. The 3D hero projects actual story and editorial virtue names as collision-checked HTML labels, prioritizes the featured story in gold, filters rear-hemisphere labels, supports zoom and localized hover/click, and preserves an accessible 2D view; linked themes are editorial, and character links stay inside their own commentary story. The Character Atlas distinguishes the exact commentary citation from the existing Sinhala story-level catalogue link. Vessantara and the Wood Gatherer open with clearly marked family excerpts and a bilingual content note; the full editorial summary is optional. The Vessantara [edition registry](packs/verse-alignments.json) keeps the selected MS stanza 224 distinct from Cowell/Rouse 226. A quiz and an MCP server are not yet part of this release.

Pinned source verification: `node scripts/verify-sources.mjs` (network and Poppler `pdftotext` needed; `JATAKA_SOURCE_FIXTURES` can point to an authorized local snapshot). See [Source register](docs/SOURCE_REGISTER.md) and [verification report](graph/verification_report.json). For GitHub Pages, select GitHub Actions as the publishing source; the Pages workflow builds and tests before uploading the artifact. Report a live link only after checking the actual deployment.

### Puskola Potha reference reader
[JA28 source-complete pilot](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja28&lang=si) offers six illustrated reading scenes, the entire eight-paragraph public-domain Chalmers translation, exact six-line Pāli stanza, a complete 1928 Sinhala-print facsimile, and a **provisional** Unicode Sinhala transcription. This is not yet a fully proofread Sinhala edition; the reader shows this status explicitly. The other existing stories remain labelled summary-only. See [gold-standard quality gate](docs/PUSKOLA_GOLD_STANDARD.md) and full_book_audit in the verification report.

Update: every one of the 75 Sinhala source lines has been compared against the pinned scan at 280 DPI. Four uncertain readings remain explicitly flagged; the high-resolution facsimiles and line-by-line review are accessible in the receipt panel. The reader has complete coverage but is not a fully verified transcription. Stage 1 now provides bilingual Verify 1 Line controls on the four flagged rows with pinned original page, editable proposed Sinhala reading and a prefilled public GitHub Issue draft. It never submits or applies a correction, and does not modify sources or uncertainty; human and CI review are required. Both public sites verified; all four rows remain unresolved.

The separate [JA3 visual source audit](docs/JA3_VISUAL_AUDIT.md) reproduces its pinned preparation and independently checks all 15 English archive paragraphs and four Pāli verse + five nonverse keys. All 97 OCR rows were inspected at 280 DPI: 25 provisionally supported, 70 uncertain, two nontext artefacts and zero certified transcription rows. JA3 remains summary-only pending specialist confirmation. [JA1 source audit](docs/JA1_SOURCE_REVIEW.md) covers eight pages and all 310 OCR rows, including all seven low-confidence rows (89 provisional, 210 uncertain, 9 nontext, 2 edition boundaries), with zero certified transcription and three new exact paragraph pins for existing actors. Both prepared records were independently rerun byte-for-byte. No new story or full reader is claimed.

**JA4, JA5 and JA6 verified source-audit metadata release ([PR #7](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/7)):** [JA4](docs/JA4_SOURCE_REVIEW.md), [JA5](docs/JA5_SOURCE_REVIEW.md) and [JA6](docs/JA6_SOURCE_REVIEW.md) add 588 visually triaged Sinhala OCR rows tied to the exact 1928 source and complete original row-hash replay. Together with the already-released JA1/JA3 audits, 995 rows have been reviewed (250 provisional lexical supports, 711 uncertain, 26 non-narrative, eight edition boundaries; zero certified transcription rows). These five summary-only stories have 139 reverified bounded English commentary paragraphs, 20 canonical verse IDs and 26 nonverse IDs. This is audit coverage, not five full readers or proofread books. Stage 1 proofreading code on main remains untouched; this metadata release adds no source text, graph relations or public reader changes. 90 tests and unchanged source report passed. GitHub Pages and ChatGPT Site v37 verified at 36/36 public routes each; Site not redeployed because the static asset bytes are unchanged.

## UI/UX and release review log

**Earlier verified UI release (23 December 2026):** [c5b2462](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/c5b2462d928e84937a77d1a98d0d88f0d2822e69) ([PR #31](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/31)), Site v59 and GitHub Pages. JA12 USJ016 now has source-grounded original editorial artwork, so 30/30 indexed stories are illustrated (35 registry entries), not 550/550 catalogue entries. 129 tests, 116 native artwork cases, all eight Scholar Desk cases and both hosts 78/78 URLs verified. Source witness hashes, OCR flags, 29 summary-only stories and JA28 provisional reader unchanged. [Artwork registry](docs/EDITORIAL_ARTWORK.md) · [Scholar Desk](docs/SCHOLAR_DESK.md) · [UI/UX review pack](docs/FULL_UI_UX_REVIEW_PACK.md) · [Run history](docs/RUN_HISTORY.md).

See the [living UI/UX engineering and release log](docs/UI_UX_REVIEW_LOG.md) for verified changes, architecture, test and deployment links, source limitations and a reusable external design-review prompt. Future verified releases update this log with dated changes, coverage and review status.

## External design review

Start with the [UI/UX release review log](docs/UI_UX_REVIEW_LOG.md), [data coverage dashboard](docs/DATA_COVERAGE.md), [architecture](docs/ARCHITECTURE.md), [source register](docs/SOURCE_REGISTER.md) and [generated verifier report](graph/verification_report.json). Open the [Sinhala full-reader reference](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja28&lang=si#reader) and a [summary-only reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja3&lang=si#reader) for a truthful comparison. Every release updates the dashboard, UI/UX log, run history and verification metrics; the log includes a ready-to-use AI review brief.

**JA7–JA9 verified source-audit and citation-display release ([PR #8](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/8), not reader-ready):** [JA7](docs/JA7_SOURCE_REVIEW.md), [JA8](docs/JA8_SOURCE_REVIEW.md), [JA9](docs/JA9_SOURCE_REVIEW.md) add 171 visually triaged rows: 54 provisional, 100 uncertain, 11 nontext, six edition boundaries; zero certified. Including prior JA1/3/4/5/6 audits, cumulative visual triage is 1,166 rows (304 provisional, 811 uncertain, 37 nontext, 14 boundaries), 169 English commentary paragraphs, 32 canonical Pāli verse and 41 nonverse IDs. All eight remain summary-only. One display-only JA7 locator correction (paragraph 11 to exact structured pin 12) changes no receipt hash or character scope.

**Stage 2 verified release ([PR #9](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/9)):** [Saṃsāra Thread](docs/SAMSARA_THREAD.md) provides 48 independently paragraph-pinned traditional commentary stops across 28 existing stories, four character threads, localized 3D/2D evidence and an exact JA28 identification reader link. It does not create historical identities or chronology, promote new source text or alter the 134 existing commentary appearance pins, source report, Stage 1 or ingestion queue.

### 22 December 2026 — Stage 2 Saṃsāra Thread (verified release)
- Exact tested main [066c1907](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/066c19079a8e27cb6ee96f3309f16780a4dae3a6), tree `0876185530eb6979b2cfad6f085983d3a7464467`, [PR #9](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/9). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51185407158), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51185422613), [main Verify](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51186499222) and [Pages](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51186500125) all green. PR attempt three resolved transient upstream source errors without relaxing checks. 97 tests, exact source audit, build and native Chromium 1440/390, Day/Night, si/en and 3D/2D verification passed.
- 48 independently verified closing-identification stops across 28 existing stories: Bodhisatta 27, Ānanda 11, Devadatta 6, Sāriputta 4. Golden connecting thread, orbital camera transitions and accessible step-by-step timeline; reduced-motion uses immediate transitions. Each traditional commentary stop carries exact paragraph, SHA-256, short verified anchor and separate Pāli receipt. Only JA28 has the exact existing provisional full-reader identification scene; other stops remain summary-only. No historical identity or chronological sequence claim.
- GitHub Pages 38/38 URLs byte-exact; ChatGPT Site v39 source `363923acc194d31c9197aaf0a9f489e0734f1f08`, version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_74f20605eba481918f5db25a0c9fe4bb`, deployment `appgdep_6b2afa5bacc0819180ec6cbbfe38e12e`, 38/38 bare URLs matched (36 exact, two HTML after removing only known hosting challenge injection). Manifest SHA-256 `92630752159f3a6563350b4f2de1f6114ecc765677121a1814f57b005c6f2f5e`, registry `ae60b5bdd330ad461e605536e738ada023948400dffcfb9af2445e7eca1a1fbe`. Live asset checks verify byte binding; native interaction checks are from exact GitHub CI.
- Corpus, verification report `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`, 134 existing appearance pins, 1,166 source-audit rows, zero certified complete books, four unresolved JA28 lines, Stage 1 and 520 queued slots unchanged. Stage 3 read-only MCP next eligible hourly run (23:15 UK); no new story ingestion.

**Run 2 reader verified release (23 December 2026):** the shared physical reader uses matching illustrated desktop spreads and portrait art/text pages with exact source-preserving pagination, lacquer and binding details, keyboard/touch support, persistent controls and a separate receipt drawer. JA28 remains the only provisional source-complete reader; all four uncertainties stay visible, and the other 29 indexed stories remain summary-only with clearly labelled decorative plates until story-specific artwork is reviewed. See the [reader intake checklist](docs/READER_INTAKE_CHECKLIST.md) and [UI/UX log](docs/UI_UX_REVIEW_LOG.md). Exact CI and deployment evidence is recorded in [Run History](docs/RUN_HISTORY.md).

**Run 3 library/universe verified release (23 December 2026):** the exact Sinhala catalogue crosswalk supplies all 550 shelf/list entries (30 indexed, 520 queued) and an absolute 001–550 scrubber. Ten Pāramī navigation headings are displayed; only four exact bilingual existing editorial theme correspondences are surfaced and linked to the existing Pāli/English source receipts, not canonical classifications or claims of attainment. A dedicated full-window Saṃsāra view reuses the verified 48-stop registry, actual 550-star sphere, accessible 550-slot 2D map, previous/next/play and existing source links. JA28's provisional source-complete reader, four uncertain readings, all source data and the 29 summary-only statuses remain unchanged. No new artwork is released. Exact CI and both production checks are recorded in [Run History](docs/RUN_HISTORY.md).

## Verified JA10 source-quality audit (23 December 2026; metadata only)

[PR #32](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/32), code `ca928caef2b942249d08f962697c59d48621be74`, tree `d4eea6ff8767d53ec5b3c961e47492a66e07a228`. Feature 51429203396/job158918707409, PR51429228861/job158917469871, main Verify51430762999/job158922798316 and Pages51430763257/job158922800024 passed; 130 local tests without skips and unchanged exact source report. Initial feature CI failed closed on the existing JA547 publisher witness; independent exact source verification passed and one unchanged retry succeeded. No gate weakening. No new ChatGPT Site deployment; Site v59 unchanged. Fresh both-host route recheck accounted for all 156 URLs: 78 Pages exact, 76 Site direct exact, root HTML normalized only for known hosting-script insertion, and the Site index canonical same-origin redirect to that exact normalized root. Completed 2026-12-23T20:46:59.864389Z, route evidence SHA-256 `9613325cd7a07a8046a96c01bc8fb160b88138544625c8435dcc82d2740564de`.

JA10 USJ010 first complete quote-free row triage of the already pinned Sinhala OCR witness: 82 rows PDF98:16–100:14, next actual heading100:15; 72 narrative rows all pending, of which 12 contain 14 unaccepted candidate glyph/segmentation changes, and 60 need other manual review. Eight non-narrative rows and two boundary rows; 0 certified. Four exact Pāli verse segments and 11 nonverse IDs, 14 Chalmers paragraphs and four existing actor pins, and USJ catalogue row010 independently reverified. Ledger `970a8195c1e3d2b88de7ab6cfdf94bec5f6ff8a7770b84a576aa78f14afa3515`; no raw OCR/source text corrections or scans published, no source/graph/queue/reader/art changes. JA10 remains summary-only; JA28 four OCR flags remain unchanged.

Cumulative nine summary-only audits: **1,248 inspected rows** (304 prior provisional lexical-support rows, 883 pending/uncertain including the 72 JA10 narrative rows, 45 non-narrative, 16 edition boundaries), 0 certified transcription rows. 183 English archive paragraphs, 36 canonical Pāli verse IDs, 52 nonverse IDs. No new story or complete reader; 30/30 indexed artwork remains distinct from source certification. Latest UI release remains v59.

[JA10 audit and limitations](docs/JA10_SOURCE_REVIEW.md).

## Verified JA11–JA13 source-quality audit (23 December 2026; metadata only)

[PR #33](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/33), exact code `f11685dfcb790747fb93789da30db8675f42bf64`, tree `6d1dd90ba8755edb645e9be1c2ebc04b5767aa8f`. feature 51440073523/job158954815083, pr 51440124990/job158954996238, main 51441135565/job158959829246, pages 51441135496/job158958464144 passed. 133 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes). Initial exact main Verify failed closed on the unchanged JA547 publisher HTML/PDF source; independent complete source verifier and parallel Pages source passed, one unchanged exact retry passed all gates. No guard weakened. No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-23T21:46:59.174754+00:00, route proof SHA-256 `e15e15f3e24623492ac342d1d62253436f5935cee6cba9e1bd1daf23c90c0d85`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA11 / USJ011 (100:15–102:28) | 91 | 59 | 27 | 3 | 2 | 14 on 11 rows |
| JA12 / USJ016 (102:31–109:36) | 296 | 214 | 72 | 8 | 2 | 29 on 29 rows |
| JA13 / USJ017 (110:2–111:22) | 66 | 51 | 10 | 3 | 2 | 10 on 10 rows |
| **Total** | **453** | **324** | **109** | **14** | **6** | **53 on 50 rows** |

All 433 narrative rows require specialist adjudication. Two proposal rows are title boundaries, not narrative. The exact pre-existing source receipts verify 59 bounded English paragraphs, 16 Pāli verse IDs and 15 nonverse IDs; current JA12 actor paragraph pins remain 23,23,23,26. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 12 summary-only audits: **1,701 inspected rows** (628 provisional lexical-support, 992 pending/uncertain, 59 non-narrative, 22 boundaries), 242 English archive paragraphs, 52 canonical Pāli verse IDs and 67 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA11 audit](docs/JA11_SOURCE_REVIEW.md) · [JA12 audit](docs/JA12_SOURCE_REVIEW.md) · [JA13 audit](docs/JA13_SOURCE_REVIEW.md).

## Verified JA14–JA16 source-quality audit (23 December 2026; metadata only)

[PR #34](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/34), exact code `e4b28240af4c6b8f7afda8e6f7d4c3c640898b9c`, tree `61ced1b63a68ccc27b567667a62fe46c675087d2`. feature 51450953436/job158994046868, pr 51450977636/job158992059747, main 51452600504/job158997543766, pages 51452600536/job158997544820 passed. 136 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes). Feature verification initially failed closed on an unchanged JA547 publisher witness. Fresh independent complete source verification reproduced the exact report, and the unchanged feature retry passed; no verification rule was weakened. No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-23T22:46:40.133357+00:00, route proof SHA-256 `51fed3af457ab5d809d46cb31f68ff77b287f9b559c1fa3d7db3d10ca8ed83ca`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA14 / USJ018 (111:25–113:40) | 100 | 66 | 29 | 3 | 2 | 7 on 7 rows |
| JA15 / USJ019 (114:0–114:34) | 35 | 13 | 19 | 1 | 2 | 0 recorded |
| JA16 / USJ020 (115:0–117:41) | 120 | 47 | 70 | 1 | 2 | 0 recorded |
| **Total** | **255** | **126** | **118** | **5** | **6** | **7 on 7 rows** |

All 244 narrative rows require specialist adjudication. The seven JA14 proposals are unaccepted: five narrative, one title boundary and one non-narrative running header. No proposal recorded in JA15 or JA16 does not mean those rows are certified. The exact pre-existing source receipts verify 40 bounded English paragraphs, 12 Pāli verse IDs and 15 nonverse IDs. Current character paragraph pins remain JA14 13,12,15,1; JA15 4,4,4,1; JA16 15,11,11,15,1. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 15 summary-only audits: **1,956 inspected rows** (754 provisional lexical-support, 1,110 pending/uncertain, 64 non-narrative, 28 boundaries), 282 English archive paragraphs, 64 canonical Pāli verse IDs and 82 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA14 audit](docs/JA14_SOURCE_REVIEW.md) · [JA15 audit](docs/JA15_SOURCE_REVIEW.md) · [JA16 audit](docs/JA16_SOURCE_REVIEW.md).

## Verified JA17–JA19 source-quality audit (23 December 2026; metadata only)

[PR #35](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/35), exact code `5873c2292de7885807e482280d795a9e1daa5e90`, tree `dde7de3228fde45793fc57226796cd915789a4a2`. feature 51461980715/job159029353051, pr 51461988845/job159029380456, main 51463112738/job159033194429, pages 51463112758/job159033195200 passed. 139 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes). All exact feature, PR and main CI gates passed without retry. No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-23T23:27:21.672512+00:00, route proof SHA-256 `f92d633dffc3bd20cdeecfbc5d4966018897049e4a043bb7e4acc97c4bde456f`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA17 / USJ012 (118:0–118:40) | 41 | 15 | 21 | 3 | 2 | 0 recorded |
| JA18 / USJ021 (119:0–120:31) | 73 | 26 | 42 | 3 | 2 | 0 recorded |
| JA19 / USJ013 (120:34–121:27) | 32 | 12 | 18 | 0 | 2 | 0 recorded |
| **Total** | **146** | **53** | **81** | **6** | **6** | **0 recorded** |

All 134 narrative rows require specialist adjudication. No proposal recorded does not mean those rows are certified or free of source uncertainty. The exact pre-existing source receipts verify 26 bounded English paragraphs, 12 Pāli verse IDs and 15 nonverse IDs. Current character paragraph pins remain JA17 5,5,7,1,1; JA18 4,4,7,8; JA19 1,2,4,4. Canonical and Sinhala catalogue numbering differ by edition and are not rewritten. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 18 summary-only audits: **2,102 inspected rows** (807 provisional lexical-support, 1,191 pending/uncertain, 70 non-narrative, 34 boundaries), 308 English archive paragraphs, 76 canonical Pāli verse IDs and 97 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA17 audit](docs/JA17_SOURCE_REVIEW.md) · [JA18 audit](docs/JA18_SOURCE_REVIEW.md) · [JA19 audit](docs/JA19_SOURCE_REVIEW.md).

## Verified JA20–JA22 source-quality audit (24 December 2026; metadata only)

[PR #36](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/36), exact code `65c03d3697730c8c4e3dbcb284b45f3795b26201`, tree `74b6a263f3660c3d30615fc0c45f3115da9ce75c`. feature 51471381506/job159061122744, pr 51471391160/job159061153948, main 51472496883/job159064917654, pages 51472496680/job159064917181 passed. 142 local tests without skips, exact unchanged verification report and 77 static files (9,017,012 bytes).  No new Site deployment; Site v59 remains unchanged. Both-host public route recheck verified all 156 URLs: 78 Pages exact, 76 Site direct exact, one root strict hosting-script normalization and one same-origin index redirect to that exact normalized root. Completed 2026-12-24T00:26:38.209768+00:00, route proof SHA-256 `8ebb9135da49fe5f9e7ddae0a5a761f10fefad5804ab312737192a45c30575e9`.

| Existing story | Bounded PDF rows | Provisional lexical support | Uncertain narrative | Non-narrative | Boundaries | Unaccepted proposals |
|---|---:|---:|---:|---:|---:|---:|
| JA20 / USJ022 (121:28–123:24) | 73 | 24 | 43 | 4 | 2 | 0 recorded |
| JA21 / USJ014 (123:28–124:37) | 52 | 19 | 25 | 6 | 2 | 0 recorded |
| JA22 / USJ023 (124:38–127:10) | 101 | 38 | 53 | 8 | 2 | 0 recorded |
| **Total** | **226** | **81** | **121** | **18** | **6** | **0 recorded** |

All 202 narrative rows require specialist adjudication. No proposals recorded does not mean those rows are certified or free of source uncertainty. Exact pre-existing source receipts verify 34 bounded English paragraphs, 12 Pāli verse IDs and 21 nonverse IDs (JA20 has 11 native nonverse keys). Current character paragraph pins remain JA20 1,1,7,4,8; JA21 1,1,2,3,3; JA22 6,13,3,3,6. No raw OCR, proposed readings, scans, source content, graph relationships, queue changes or artwork changes published. Zero certified transcription rows; each story remains summary-only. Cumulative 21 summary-only audits: **2,328 inspected rows** (888 provisional lexical support, 1,312 uncertain narrative, 88 non-narrative, 40 boundaries), 342 English archive paragraphs, 88 canonical Pāli verse IDs and 118 nonverse IDs. Source certification and reuse-rights review remain open; existing 30/30 artwork and provisional JA28's four OCR flags are unchanged. Latest UI release remains v59.

[JA20 audit](docs/JA20_SOURCE_REVIEW.md) · [JA21 audit](docs/JA21_SOURCE_REVIEW.md) · [JA22 audit](docs/JA22_SOURCE_REVIEW.md).

## Verified JA3 full-reader release — 24 December 2026

[Read the Golden Bowl / සේරිවාණිජ ජාතකය](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja3&lang=si#reader) · [Pages mirror](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja3&lang=si#reader) · [PR #38](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/38). Exact released code `f40336fbff6981d4d1c1f3c75013c74572e05448`, tree `49f9e11b41d627f6c970d79d0008f48549166360`. Site v60 deployed at 11:22 UTC; independently verified both hosts at 11:23 UTC.

- Complete public-domain 1895 English narrative (15 paragraphs) and separately labelled complete modern Sinhala translation **draft** (15 paragraphs); historical 1928 printed source remains link-only: 97 rows, 25 provisional, 70 uncertain, 2 non-text, 0 certified. No historic OCR text or facsimile republished. Four exact canonical Pāli stanza IDs and all source/graph receipts unchanged. Two previously verified editorial/archival illustrations reused.
- Data coverage: 30 indexed of 550, 520 queued; 2 complete English readers (JA28 and JA3), 1 provisional source-complete historic Sinhala reader (JA28), 1 modern Sinhala translation draft (JA3), 28 summary-only. Zero fully certified books. All 84 research-only title crosswalk candidates remain unpromoted.
- Quality: feature [CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51569962026) (verified retry job 159386451058), PR [CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51569970365), exact [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51573460419) and [Pages](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51573460390) green; 147/147 tests, 8 native reader combinations (1440/390 px × SI/EN × Day/Night), 4 JA3 native art cases, existing JA28 scholar/drag controls and all artwork assertions passed. The two prior failures were correctly fail-closed publisher bytes and an old hash-only native gesture fixture; the fresh document and actual pointer test remain mandatory.
- Release assets: 79 files / 9,059,789 bytes, no corpus/source mutation; inventory SHA-256 `95f0fd71f168bf0fe0146115d147afa89a5aebe461c9a26eb31ac734aad0bf15`. All 160 routes verified (Pages 80 exact; Site 78 exact and 2 strictly normalized hosting HTML, one canonical index alias); route proof SHA-256 `42c9cc56bd79511aedc595f5272556f7022a0782cac828f5ee14fe7dc7847d54`. Actual public reader in SI and EN on both hosts: page-turn, page counter, complete-narrative label, source separation and historical uncertainty notice; Site source drawer confirms all 97 historic rows and official source links. No claim of a certified Sinhala edition.
- Next: migrate JA28 and JA3 into a reusable, on-demand `web/data/books/{id}.json` reader loader with legacy aliases and unchanged source layers. Benchmark OCR preprocessing using 71 visually confirmed JA28 reference lines and four excluded unresolved lines, CER/WER and false-confidence review. Use the 29-story adjudication baseline (4,140 narrative rows, 2,180 uncertain, 52.66%) separately, with no extrapolation or automatic clearance. Then resume existing story readers one at a time; new catalogue ingestion remains paused.

