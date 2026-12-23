# Jātaka Cosmos: complete design, architecture & release review pack

**Snapshot: 23 December 2026, editorial artwork v46 verified release.** For external AI/UX review. Review current live versions independently; candidate work is not production until all exact CI and live checks pass.

## Quick status
- Official repository: https://github.com/DhammaAtlas/jataka-knowledge-graph
- Production: https://jataka-cosmos.laceypigeon64.chatgpt.site/ and https://dhammaatlas.github.io/jataka-knowledge-graph/
- **Latest verified release (23 December 2026):** [5c7699c](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/5c7699c45cabac700ceab50881179d50920da523) ([PR #23](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/23)), Site v51 and GitHub Pages. Two independently source-grounded original illustrations for JA17 and JA18; 17/30 indexed stories have their own editorial artwork. 119 tests, 64 native illustration cases, all eight Scholar Desk cases and both hosts 65/65 URLs verified. Source and OCR flags, 29 summary-only books and JA28 provisional full reader unchanged. [Artwork registry](EDITORIAL_ARTWORK.md) · [Scholar Desk](SCHOLAR_DESK.md) · [UI/UX review pack](FULL_UI_UX_REVIEW_PACK.md) · [Run history](RUN_HISTORY.md).
- Previous source-review release: d73f032 / PR #5 / Site v36; 407 JA1/JA3 rows audited, 134 exact commentary pins.
- Stage 1 released. Four JA28 uncertain-row receipts, original pinned page, public issue draft only. New modal contrast 15.848:1 Day / 13.429:1 Night, both 1440/390, English/Sinhala, Escape/focus native tests. Actual live modal v37 line 138:13 and exact draft metadata verified without submission. No source, queue or uncertainty changes.
- Stage 2 Saṃsāra Thread released: 48 independently pinned traditional commentary stops across 28 stories, 4 threads; native 3D and 2D, both languages and viewport checks passed. The separate read-only MCP candidate is not live; Living hardcover, eleven illustrated stories and Run 4 Scholar Desk are live; next, independent JA13/JA14 artwork candidate.
- Existing 30-minute schedule runs at :15/:45 UK, staggered with Tipiṭaka :00/:30. One stage per PR/run, gated releases; bulk new-story ingestion paused until the existing source/reader gate. No Tipiṭaka changes.

- **Separate JA4/JA5/JA6 verified metadata release (PR #7):** 588 additional rows (total 995 across five existing summary-only stories); zero certified transcription rows, no source or public-byte changes. Stage 1 v37 remains live. This metadata-only batch passed feature/PR/main/source/build/Pages gates with both public hosts verified 36/36; no static bytes changed and Site redeployment was unnecessary.

## Reviewer tasks
Please first test production, then inspect the released PR and next staged roadmap separately. Stages 1 and 2 and Puskola Runs 1–4 are production; the separate MCP candidate remains pending. Score design, readability, accessibility, localisation, performance, onboarding, provenance transparency, and mobile reading. Prioritize 5–10 improvements; give actual locations/screenshots, technical approach and acceptance criteria. No generic design templates. Do not invent missing translation, identification, full-book proofread status or historical claims. Consider additional value from collaborative proofreading and traditionally attributed threads while preserving evidence. The ongoing schedule and code state will change; rely on latest GitHub CI and production receipts when reviewing.

---
# Jātaka Cosmos — full UI/UX engineering log
22 December 2026 | Released on main and both public websites

## Project and scope
An interactive, Sinhala-first heritage library and citation-linked knowledge graph for the Jātaka tales. The goal is a warm, scholarly and family-friendly Sri Lankan storybook, not a generic AI dashboard.

- Repository: https://github.com/DhammaAtlas/jataka-knowledge-graph
- Live ChatGPT Site: https://jataka-cosmos.laceypigeon64.chatgpt.site/
- GitHub Pages: https://dhammaatlas.github.io/jataka-knowledge-graph/
- Full-text provisional reader (Sinhala): https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja28&lang=si#reader
- Full-text provisional reader (English): https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja28&lang=en#reader
- Summary-only example: https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja3&lang=si#reader
- Report: https://github.com/DhammaAtlas/jataka-knowledge-graph/blob/main/graph/verification_report.json

## Released UI/UX changes
| Previous problem | Implemented | Validation |
|---|---|---|
| Reader misaligned to right, empty left | Centered responsive physical book stage, balanced margins, desktop spreads and mobile single pages | Native desktop/mobile viewport checks |
| Cramped internal scrolling | Measured auto-pagination preserving text, splitting at whitespace or complete Unicode graphemes | All paginated leaves fit at 1280,1920,390px |
| Static scene swap | StPageFlip 2.0.7 MIT, real corner-drag curl, paper/spine shading, covers, keyboard and touch controls | Native Chrome CDP actual corner drag and keyboard turn passed |
| Navigation trap | Back to Library, Prev/Next Book, language switch, deep link and reading-position continuity | Reader navigation, family and source regression tests |
| Dark brown stripes | Warm ivory/sand #FAF6EE/#F3ECE0, cream pages, terracotta, ochre, rich espresso text; optional candlelit night mode | Default day, saved theme, responsive layout |
| Flat hero | Interactive illustrated cover and featured-book carousel; true Three.js WebGL story sphere, gold nodes and theme orbits | Actual WebGL star clicked in headless Chromium; 2D and keyboard fallback verified |
| Intrusive provenance notes | Compact unresolved-reading badge and expandable Source & Evidence area; separate canonical Pāli, commentary and catalogue lanes | All source evidence and four JA28 review flags preserved |
| 550 titles difficult to navigate | Searchable source-backed catalogue; 30 indexed identities, 520 explicitly queued | No unverified story opens as invented narrative |

## Architecture
- Browser-native HTML/CSS/JavaScript ES modules, free static hosting; no paid inference runtime.
- web/app.mjs: language/selection state, homepage, shelf, reading and evidence controls.
- web/physical-book.mjs: StPageFlip, measured pagination, reduced-motion fallback, resize, keyboard.
- web/puskola-book.mjs: source-bounded full reader, scenes, facsimiles, line-review records and uncertainty details.
- web/reader.css: centered spreads, page sizing, typography and navigation.
- web/hero-constellation.mjs: Three.js scene, verified story/theme membership, raycasting, fallback.
- web/hero.css: heritage palette, raised illustrated cover, hero composition.
- web/heritage-model.mjs: catalogue, search, adjacent indexed stories.
- web/stories.json, packs/catalogue/catalogue.json, graph/verification_report.json: explicit coverage/evidence status.
- Vendored MIT StPageFlip 2.0.7 and Three.js 0.180.0, licences included.
- scripts/browser-smoke.mjs and scripts/hero-smoke.mjs: actual Chromium regression tests. npm test and npm run build.

## Release verification
- Main commit: 9303e86e5fb503e26178e8ab2f4f8c1c0941c6be
- Merged PR: https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/2
- Feature CI https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51144383173 — passed.
- PR CI https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51144399695 — passed.
- Main CI https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51144733760 — passed.
- Pages deploy https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51144733796 — passed.
- 75 automated unit tests, source audit, build and native browser smoke at 1440/390 desktop/mobile passed; extra reader checks at 1280/1920.
- 35/35 GitHub Pages URLs matched tested files exactly. ChatGPT Site: 33 exact responses plus 2 HTML responses exact after accounting for Cloudflare hosting-script injection.
- Live JA28 Sinhala desktop reader advanced from page 8 to 10 of 22. Cloud preview used 2D fallback; actual WebGL/raycasting verified in real native Chromium.

## Source scope and unfinished work
- 550 numbered catalogue slots; 30 source-linked story identities; 520 queued. 126 canonical lines, 90 source references, 134 paragraph-linked commentary appearances on both live sites, including three exact JA1 actor paragraph pins.
- JA28 Nandivisāla full-text provisional reader: 75 original Sinhala lines visually reviewed, four uncertain readings remain. Not a fully certified Sinhala edition.
- 29 existing summary-only stories need upgrades. JA1 and JA3 source preparation: 52 English paragraphs, 8 canonical Pāli lines, 407 raw Sinhala OCR rows requiring specialist proofreading. [JA3 visual audit](JA3_VISUAL_AUDIT.md) covers all 97 prepared rows at 280 DPI: 25 provisionally supported, 70 uncertain, 2 nontext; zero certified. The prepared record was exactly reproduced, with 15 English paragraphs and four verse + five nonverse Pāli source keys independently verified. [JA1 source audit](JA1_SOURCE_REVIEW.md) covers all eight page images and subsequently all 310 OCR rows (89 provisional, 210 uncertain, 9 nontext and 2 edition boundaries), including all seven low-confidence rows, with no certified transcription. Both preparations replayed byte-for-byte using the exact original PDF/OCR witnesses. Do not present either public summary as a complete book.
- New story bulk ingestion paused until the source quality gate. Illustrations are editorial AI story images, not historical evidence.

## External AI review prompt
Act as a world-class senior product designer, interaction designer, accessibility specialist and frontend architect. Review the actual Jātaka Cosmos live website, both desktop and mobile, and the repository against this release log. Aim for a bespoke, warm, accessible Sri Lankan illustrated heritage library. Avoid generic AI dashboards or proposals that change the source data.

Inspect: (1) hero hierarchy, tactile cover and carousel, WebGL visual quality and accessible 2D fallback; (2) centered book and spread layout, natural pagination, Sinhala typography, text line lengths, page lighting, navigation, gestures and zoom; (3) shelf search, indexed/queued status and 550-title discovery; (4) warm palette, illustrations, mobile responsiveness and visual coherence; (5) source panel, historical vs editorial evidence and OCR uncertainty; (6) keyboard/focus, contrast, reduced motion, touch performance, language and reading-position continuity.

Return a 1–10 score for design, readability, navigation, mobile, accessibility and performance; top 5–10 prioritized improvements with site observations/screenshots if available; proposed layout/interactions, technical approach, affected files, measurable acceptance criteria for each; actionable staged roadmap. Clearly distinguish defects from aesthetic preferences. Do not invent text, hide uncertainty, or modify live repositories. Provide a review I can give to Baba to implement next.

## 7. Ongoing release-log policy
Append a dated entry after each verified release with changed features/data, exact commit and PR, test results, deployment status for both live sites, current coverage and any remaining review limitations. Refresh the external-review brief when the UI changes. Keep old entries as history; do not label a candidate as live until verified. This file complements the machine-readable verification report and existing run history.

### 22 December 2026, 19:38 UTC — Day/Night contrast and focused reader (verified release)
- Replaced fixed hero colors with semantic Day/Night palette tokens and verified 54 visible text surfaces in each of four theme/viewport combinations. Lowest measured hero contrast 6.918:1 (AA target 4.5:1).
- Reader day/night toolbar and pagination controls use explicit opaque themed surfaces and ink; 14 controls per test combination. Minimum Day 16.804:1, Night 13.429:1. Disabled pagination buttons retain themed surface and 0.45 opacity.
- Active book hides the hero and centers a viewport-constrained stage; 1440×844 stage 506px and pagination ends at y813.8; 390px has appropriate outer page scrolling. No inner page scroll or horizontal overflow. Back restores hero, Prev/Next and language still work.
- Combined Cosmos filters/view controls and collapsible story-picker/legend; retained real WebGL star click, 2D fallback and keyboard access.
- Verified 75 unit tests, static build and full native Chromium browser/reader theme/hero regression suites. No source records, provenance, coverage flags or queue changed. Candidate status only until exact GitHub main CI and both live deployments are checked.


**Verified release record (22 December 2026, 19:38 UTC):**
- Exact tested UI commit and production source: [4c79f7be5903849cb15bc9fff7022cec4e9ad80a](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/4c79f7be5903849cb15bc9fff7022cec4e9ad80a), tree `1ee8ae7d133fb023b834d4dd7a9b28420796482c`. [PR #3](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/3) merged by a non-force compare-and-swap to the exact checked commit.
- Feature CI [51149356039](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51149356039) and PR CI [51149373840](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51149373840) passed. Main CI [51149753147](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51149753147) and Pages deployment [51149752986](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51149752986) passed on the second attempt. Both first attempts failed closed because the existing JA547 publisher briefly returned a mismatched HTML title and unpinned PDF bytes; the independent retrieval subsequently matched the exact registered title and PDF SHA-256. No source pin, gate or test was weakened.
- 75 automated tests, exact source audit, unchanged verification report, production build and all native Chromium regression suites passed. Day reader controls measured minimum 16.804:1; Night 13.429:1; hero minimum 6.918:1 across Day/Night and 1440/390 widths. Actual corner drag, keyboard page turns, WebGL star selection, accessible 2D fallback, Back/Prev/Next and language navigation retained.
- [GitHub Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/): all 34 files and root homepage alias returned HTTP 200 and exactly matched the tested SHA-256 bytes (35/35).
- [ChatGPT Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) native publication v34 at 19:34:57 UTC, source `ef2077908bd6eab29ed73802168c6087681f0b3d`: all 35 HTTP URLs verified. 33 were byte-identical, and the two HTML responses matched exactly after removing only the observed Cloudflare hosting-injected script from the byte comparison.
- Scope unchanged: 30 indexed story identities, 520 queued, 126 canonical lines, 90 source references, 131 paragraph-linked commentary appearances. JA28 still has four unresolved readings and is provisional. JA1/JA3 full-book source preparation remains unpublished; no new story, data upgrade, queue change or scheduling change. `graph/verification_report.json` remains SHA-256 `0eb419947a36a88ee0abf4a0590db42dd410c9ee8b9202161bf6c54cff952ac3`.

### 22 December 2026 — Localized 3D constellation labels (candidate)
- Project measured HTML labels from real verified story-star and editorial virtue world coordinates into CSS pixel positions. The featured JA-number/title gets priority and a gold border. Other front-facing stories are depth-ranked; rectangle collision/gutter checks and a reserved hover region keep the overlay readable, including mobile. Zoom raises the story-label cap from eight to ten; available screen space controls the actual count.
- English/Sinhala titles use the exact catalogue label; virtue labels use the existing editorial theme labels. Pointer and keyboard activation opens the same indexed story. The star hover card includes the first editorial virtue; the accessible 2D map and source model are unchanged.
- Local unit suite: 78 passed; production build passed. Restored Chromium native hero test: desktop 8 story + 3 virtue labels in both languages, zoom 10 + 3; mobile English 7 + 1, Sinhala 6 + 3; exact active titles, zero label overlap, viewport bounds, 6.918:1 minimum sampled hero contrast, native star click and fallback passed. CI remains the release gate. No corpus, source pin, report or queue changes.
- JA26 Character Atlas links the existing English commentary and the pinned Sinhala story-level catalogue separately; the exact Chalmers locator is displayed in Sinhala only when the verified paragraph matches, and remains verbatim in English. No Sinhala passage or new PDF URL is invented.
- Shared cover identity formatting distinguishes Sinhala catalogue numbers from canonical JA IDs on featured covers, carousel, all numbered shelf slots, indexed cards and both physical reader editions. Sinhala displays `පන්සිය පනස් ජාතක පොත`, `අංක NNN` and the sourced Sinhala title. English displays `THE JĀTAKA TALES`; unknown queued identities remain Catalogue NNN, not JA. New native regression checks JA1, JA28 and queued 550 in both languages. Local unit suite now 79 passed.

- Cross-browser CI caught a renderer-font wrapping difference after first projection; intrinsic max-content width, fractional measured rectangle bounds, actual post-placement collision guard and font-ready redraw fix it, retaining strict no-overlap assertions. The failed candidate was not merged.


---
# Current data coverage (verified main)
# Jātaka Cosmos — data coverage and ongoing release log

**Verified baseline: 22 December 2026.** This is the public Jātaka Cosmos project, not Tipiṭaka Cosmos. These counts come from the actual generated [verification report](../graph/verification_report.json), [catalogue](../packs/catalogue/catalogue.json), [quality metrics](QUALITY_METRICS.json) and [source register](SOURCE_REGISTER.md). A count of source records is not a count of fully verified books.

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
| Appearances linked to pinned commentary paragraphs | 134 |
| Historical identity equivalences claimed | 0 |
| Explicitly reviewed edition alignment | 1 |
| Fully verified complete books | 0 |
| Source-complete provisional full reader | 1 (JA28; four unresolved Sinhala readings) |
| Indexed summary-only stories awaiting full reader upgrade | 29 |
| Original JA28 Sinhala lines visually compared | 75/75 |
| Source preparation awaiting proofreading | JA1 + JA3: 407 Sinhala OCR lines, 52 English paragraphs, 8 canonical Pāli lines |

All 550 catalogue rows are discoverable, but only 30 can open a source-linked story. Catalogue titles are not interchangeable identity proof. The 84 strict title candidates are unverified and not published as verified crosswalks.

## Per-story verified counts
| Pāli story ID | Sinhala catalogue number | Pāli segments | Source receipts | Commentary appearances | Paragraph-pinned appearances |
|---|---:|---:|---:|---:|---:|
| ja1 | 001 | 4 | 3 | 3 | 0 |
| ja3 | 003 | 4 | 3 | 4 | 0 |
| ja4 | 004 | 4 | 3 | 5 | 5 |
| ja5 | 005 | 4 | 3 | 4 | 4 |
| ja6 | 006 | 4 | 3 | 4 | 4 |
| ja7 | 007 | 4 | 3 | 3 | 3 |
| ja8 | 008 | 4 | 3 | 3 | 3 |
| ja9 | 009 | 4 | 3 | 3 | 3 |
| ja10 | 010 | 4 | 3 | 4 | 4 |
| ja11 | 011 | 6 | 3 | 5 | 5 |
| ja12 | 016 | 4 | 3 | 4 | 0 |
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
- Remaining source work: finish the existing 29 source-text upgrades before adding new stories. Preserve source rights, exact passages, edition boundaries and any uncertainty; do not invent missing material.

## How to update this log

After every verified release, update the dashboard and per-story counts directly from the generated report and catalogue, reconcile QUALITY_METRICS.json, append a dated release entry (exact commit/PR, tests, deployment links, new story data or UX changes), and refresh README's snapshot. Only report source-complete or fully verified when the full_book_audit supports that claim; never equate a candidate build with deployed coverage. Keep historical entries in RUN_HISTORY.md and UI_UX_REVIEW_LOG.md. The [living UI/UX review log](UI_UX_REVIEW_LOG.md) contains the external AI review prompt.

### Release history
- 2026-12-22: 550-slot catalogue and heritage reader, 30 indexed stories and 520 queued; no corpus expansion.
- 2026-12-22: actual StPageFlip reader physics, warm day/night palette, Three.js hero and responsive navigation shipped. Source counts and evidence unchanged. Main 9303e86e5fb503e26178e8ab2f4f8c1c0941c6be, 75 tests, CI and both production endpoints verified.


---
# User-approved staged roadmap (20:07 UK)
# ROADMAP & SCHEDULE UPDATE FOR BABA — STAGED EXECUTION (VERIFY 1 LINE, SAṂSĀRA THREAD & DHAMMAATLAS MCP SERVER)

Repository: https://github.com/DhammaAtlas/jataka-knowledge-graph
Live Sites: https://jataka-cosmos.laceypigeon64.chatgpt.site/ | https://dhammaatlas.github.io/jataka-knowledge-graph/
Tipiṭaka Reference (READ-ONLY — DO NOT MODIFY): https://github.com/chamarairesh1982/tipitaka-knowledge-grap

## SCHEDULING & EXECUTION RULES
- Continue running on the existing **hourly schedule at `:15` past the hour** (staggered with the 30-minute Tipiṭaka task; never modify or interfere with Tipiṭaka).
- Keep bulk new-story ingestion paused until the existing 30 stories meet the full-book quality gate.
- Execute the 3 breakthrough stages below **sequentially (one stage per PR / run)** so every release stays clean, tested, and green on `main`.
- Use **100% free, open-source tools and free-tier hosting only**. Preserve all provenance receipts, SHA-256 hashes, OCR uncertainty flags, and strict separation between canonical Pāli, commentary, and editorial layers.

---

## STAGE 1 (NEXT RUN) — "VERIFY 1 LINE" COMMUNITY OCR PROOFREADING MODAL
Branch: `feat/verify-1-line-ocr`
1. Inside `web/puskola-book.mjs`, add a subtle inline button on every flagged uncertain Sinhala line (`sinhala_unresolved_lines` in JA28, and upcoming JA1/JA3 OCR rows):
   - Sinhala: `මෙම පේළිය සත්‍යාපනය කරන්න` | English: `Verify this line`
2. Clicking it opens a clean, accessible modal displaying:
   - The 280-DPI printed line crop (or exact page region) directly above the current OCR text.
   - An editable Sinhala text input pre-filled with the current OCR reading + optional note.
   - A `Submit Correction` button that opens a pre-populated GitHub Issue URL (`https://github.com/DhammaAtlas/jataka-knowledge-graph/issues/new?...`) containing structured JSON/YAML: `story_id`, `line_ref`, `original_ocr`, `proposed_sinhala`, and `source_sha256`.
3. Pure client-side URL generation (zero backend, zero tracking). Add a Chromium smoke test verifying the modal and generated GitHub Issue URL on `JA28`.

---

## STAGE 2 (FOLLOWING RUN) — "SAṂSĀRA THREAD" (3D FLY-THROUGH ACROSS VERIFIED LIVES)
Branch: `feat/samsara-thread-flythrough`
1. Upgrade `web/hero-constellation.mjs` with a **`භව චාරිකාව / Fly Across Lives`** mode:
   - Provide a character selector listing figures with multiple verified commentary appearances (e.g., Bodhisatta, Devadatta, Brahmadatta, Ānanda).
   - When selected, draw a glowing golden thread connecting that character's verified story stars in 3D space.
   - Smoothly animate the Three.js camera from star to star (with `Next Life →` / `Play` controls).
   - At each stop, show a floating **Evidence Card** with: Story Title, Role in that life, Pāli Gāthā ref, exact paragraph-pinned commentary receipt (explicitly labeled *Traditional Commentary Appearance*, never historical fact), and a direct `Open Book` button.
2. Provide the exact same step-by-step timeline in the **2D fallback** and for `prefers-reduced-motion`.
3. Add a Chromium smoke test verifying the thread renders and steps cleanly in both `si` and `en`.

---

## STAGE 3 (AFTER STAGE 2 MERGES) — KEYLESS, READ-ONLY "DHAMMAATLAS MCP SERVER"
Branch: `feat/dhammaatlas-mcp-server`
Build a public, read-only, keyless **Model Context Protocol (MCP)** server inside `mcp/` (deployable on free-tier Cloudflare Workers or GitHub Pages-backed static edge worker) that reads directly from our verified static JSON shards (`web/stories.json`, `packs/catalogue/catalogue.json`, `graph/verification_report.json`):
1. **Supported Read-Only MCP Tools:**
   - `search_jatakas(query, lang, virtue, character)` — searches the 550 catalogue and verified stories, returning Sinhala & Pāli numbers, titles, and verification status.
   - `get_jataka_story(id)` — returns verified Pāli gāthā, full-text status, source receipts, SHA-256 hashes, and unresolved OCR flags (never fabricated text).
   - `trace_character_appearances(character)` — returns all verified commentary appearances with exact paragraph-pinned locators.
   - `get_verification_report()` — returns live audit counts and source provenance scope.
2. **Documentation & Discovery:**
   - Add a compact **"Connect Your AI (MCP)"** section in the website footer/about drawer and `README.md` with one-line copyable setup commands for Claude Code, Codex, and MCP-compatible clients (read-only, no API key required), plus a clear note to always inspect the cited verse/receipt.
3. **Tests:**
   - Add automated unit/integration tests for every MCP tool endpoint verifying schema validity, receipt inclusion, and zero hallucinated records.

---

## QUALITY GATES FOR EVERY STAGE
1. Sync `main` -> create feature branch -> implement -> update `docs/ROADMAP.md` and `docs/RUN_HISTORY.md`.
2. Run `npm test`, `npm run build`, and headless Chromium smoke tests (desktop 1440px + mobile 390px, Day + Night contrast checks).
3. Open PR -> confirm CI passes -> merge to `main` -> deploy to both GitHub Pages and the ChatGPT Site -> report back with live links, test counts, and next scheduled stage.

---
# Full verified/candidate run history from main
# Jātaka Cosmos run history

- 21 December 2026: Built a three-story, Sinhala-first pilot. Preserved Ja 1 and Ja 3 and the distinct Sinhala 016/Pāli 012 numbering of Nigrodhamiga. Logged nine source receipts and 12 exact Pāli segments.
- 21 December 2026, first expansion: added two source-verified readings (Ja 316 and Ja 407), eight individually pinned character appearances and a manually controlled 3D perspective. Preserved separate original, canonical and commentary layers.
- 21 December 2026, second expansion: pinned Vessantara as Ja 547 / Sinhala 541. Added a reviewed native-MS 224 ↔ Cowell/Rouse 226 alignment with a wrong-224 counterexample; six extra paragraph-bound appearances and a bilingual family excerpt.
- 21 December 2026, third expansion: added Cūḷaseṭṭhi (Ja 4 / Sinhala 004), one complete MS stanza and five paragraph-bound appearances. The flame simile is canonical; the trading episodes are commentary.
- 21 December 2026, fourth expansion: added Taṇḍulanāḷi (Ja 5 / Sinhala 005), one complete MS stanza and four paragraph-bound appearances. Wealth, appointment and bribery details stay outside the canonical stanza.
- 21 December 2026, fifth expansion: added Devadhamma (Ja 6 / Sinhala 006), one complete MS stanza and four paragraph-bound appearances. The qualities named in the verse are separate from the narrator’s story about the princes and the pool.
- Next: independently verify the next catalogue crosswalks before extending the eligible queue.

- 2026-12-21: Verified Ja 7 / Sinhala 007, four native Pāli segments, three source receipts and three commentary appearance pins. Added an optional fuller reading with a child-safe default excerpt and bilingual content note.

- 2026-12-21: Verified Ja 8 / Sinhala 008, four native Pāli segments, three source receipts and three scoped narrative appearances. Added a fail-closed exact exception for the genuinely short Chalmers entry.

- 2026-12-21: Verified Ja 9 / Sinhala 009, four canonical Pāli segments, three source receipts and three paragraph-pinned appearances. Preserved the edition-specific spelling and canonical/commentary distinction.

- 2026-12-21: Verified Ja 10 / Sinhala 010 with four exact canonical lines, three source receipts and four paragraph-pinned appearances. Kept the commentary frame and past-life plot separate from the canonical stanza.

- 2026-12-21: Verified Ja 11 / Sinhala 011 with six exact verse lines, three source receipts and five paragraph-pinned character appearances. The default family excerpt omits descriptions of hunting; the fuller reader carries a bilingual content note.

- 2026-12-21: Verified Ja 13 / Sinhala 017 with six exact Pāli segments, three source citations and five paragraph-pinned commentary appearances. Added an original bilingual family excerpt about listening to warnings, with a content note separating the historical stanza's gender prejudice from the reader's teaching prompt.

- 2026-12-21: Vātamiga (Ja 14 / Sinhala 018) adds four native Pāli segments, three source citations and four scoped commentary appearances. The independently hosted Chalmers witness is tested by exact archive boundaries. The default family reading ends with the deer being let go.
- 2026-12-21: Reviewed and pinned an independent archival witness for the fifteen prior commentary readings after intermittent upstream HTTP 403. Preserved prior witness fingerprints and audited character anchors separately from the canonical and Sinhala catalogue checks.
- 2026-12-22: Kharādiya (Ja 15 / Sinhala 019) adds four exact Pāli segments, three source citations and four paragraph-pinned appearances. The family excerpt stops before the hunting outcome. The source note keeps Chalmers and Sujato’s differing readings separate.
- 2026-12-22: Tipallatthamiga (Ja 16 / Sinhala 020) adds four exact Pāli lines, three source citations and five scoped appearance pins. The commentary’s successful escape is not combined with Ja 15’s outcome. The family excerpt omits hunting details.
- 2026-12-22: Māluta (Ja 17 / Sinhala 012) adds four exact Pāli lines, three source receipts and five paragraph-pinned appearances. The reader distinguishes canonical Ja 12 from Sinhala 012 and frames the disagreement as an exercise in listening.
- 2026-12-22: Matakabhatta (Ja 18 / Sinhala 021) adds four exact native Pāli lines, three source receipts and four paragraph-pinned appearances. A gentle family excerpt and bilingual note separate the omitted animal harm from the optional fuller reading.
- 2026-12-22: Āyācitabhatta (Ja 19 / Sinhala 013) adds four exact Pāli lines, three source receipts and four commentary appearance pins. The original family excerpt introduces the monks’ question without describing animal harm.
- 2026-12-22: Naḷapāna (Ja 20 / Sinhala 022) adds four exact canonical lines, three source receipts and five paragraph-pinned appearances. The commentary miracle and water-ogre stay separate from the canonical stanza; the family excerpt omits the threat.

- 2026-12-22: Kuruṅgamiga (Ja 21 / Sinhala 014) adds four exact Pāli lines, three source receipts and five paragraph-pinned appearances. The family excerpt focuses on noticing unusual fruit and choosing another tree; the hunter narrative and traditional identities remain commentary.
- 2026-12-22: Repeated university catalogue timeouts blocked Ja21 PR CI while the same exact feature build passed. Retrieval now proves the one shared catalogue before other sources, bounds parallel story verification to six, and uses a bounded alternative HTTPS client on the same pinned publisher URL for a retry. Original hashes, locator rules and fail-closed checks are unchanged. No source HTML is bundled or committed.

- 2026-12-22: Manuscript/astrolabe redesign candidate: ivory reading card, localized interactive labelled graph, accessible flat view, receipt drawer, story/virtue/character filters and report-driven provenance. No new stories or inferred historical identities; exact report/corpus consistency enforced at build. 46 tests and 1440/390 Chromium smoke passed locally.

- 2026-12-22: Bhojājānīya (Ja 23 / Sinhala 024) adds four exact Pāli lines, three pinned sources and five commentary-paragraph appearances. Family excerpt focuses on mercy and fair government; injury and death stay in the clearly marked fuller retelling. The verse does not establish the other narrative events.

- 2026-12-22: Ājañña (Ja 24 / Sinhala 015) adds four exact Pāli lines, three pinned sources and five paragraph-scoped appearances. Commentary explicitly refers to Ja23, not a duplicate identity; family excerpt focuses on cooperation and proper governance.

- 2026-12-22: Tittha (Ja 25 / Sinhala 025) adds four complete canonical Pāli lines, three source receipts and seven paragraph-pinned character appearances. Family clip focuses on patient investigation and adapting an approach; the commentary’s meditation and attainment narrative remains a separate traditional layer.

- 2026-12-22: Mahiḷāmukha (Ja 26 / Sinhala 026) adds four exact Pāli lines, three source receipts and nine paragraph-scoped appearances. The original family excerpt emphasizes kind speech, good company and patient inquiry; the optional fuller summary mentions harm non-graphically.

- 2026-12-22: Abhiṇha (Ja 27 / Sinhala 027) adds four exact Pāli lines, three source receipts and nine paragraph-pinned character appearances. Family excerpt emphasizes close friendship and compassionate attention; fuller commentary includes the separation, reunion and traditional identities.

- 2026-12-22: Nandivisāla (Ja 28 / Sinhala 028) adds the complete six-line canonical stanza, three pinned sources and five paragraph-scoped character appearances. Family excerpt emphasizes respectful speech without wagering details.


- 2026-12-22 19:38 UTC: Day/Night contrast and focused physical reader released on both public sites at exact tested UI commit `4c79f7be5903849cb15bc9fff7022cec4e9ad80a` ([PR #3](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/3)). Feature/PR/main CI and Pages deployment green; 75 tests and native reader/theme/hero suites passed. All 35 GitHub Pages URLs and all 35 ChatGPT Site v34 URLs matched the tested build (two ChatGPT HTML responses allowed only the observed hosting script). Reader contrast Day 16.804:1, Night 13.429:1; hero minimum 6.918:1. Publisher transient recovered without changing strict source pins. No corpus or queue changes; record details in [UI/UX review log](UI_UX_REVIEW_LOG.md).


---
### 22 December 2026, 20:18 UTC — Projected 3D labels, bilingual cover identities and character sources (verified release)
- Exact tested [main commit](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/41d4c4d5bd99f6dcd2a7fe384e3daa4a2c6dbaa9), tree `a31e771c5ee2d72a17e173ce6502d0d233abf6ea`, [PR #4](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/4). Non-force compare-and-swap retained the exact code tested.
- [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51158278587), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51158295938), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51158917820) and [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51158917707) all green. Earlier candidate 680c617 caught actual cross-font label overlap on CI and was not merged; corrected intrinsic-width, fractional measurement, font-ready redraw and post-placement DOM collision guard. A transient Ubuntu package repository error on PR CI recovered on exact retry without changing gates.
- All 79 automated unit tests, exact source audit, unchanged verification report, static build and real native Chromium browser/reader/hero suites passed. At 1440 px both languages show eight front-ranked story labels (including active title) plus three virtue labels, zoom ten plus three. At 390 px both languages show six story plus three virtue labels in GitHub Chromium. No overlapping or out-of-bounds label rectangles; localized titles and actual star clicks, keyboard/2D fallback, JA26 source links, JA1/JA28 physical covers and queued 550 catalogue labels pass. Minimum sampled Day/Night hero contrast 6.918:1; reader Day 16.804:1, Night 13.429:1.
- [GitHub Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/): 35/35 URLs returned HTTP 200 and matched exact SHA-256 bytes, including homepage alias. [ChatGPT Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) v35 (published source `d898879c5600e51d4733af054a8a23db84269ef3`): 35/35 URLs verified (33 exact bytes; two HTML pages byte-identical after removing only the observed Cloudflare hosting-injected challenge script). Tested 34-file deployment manifest SHA-256 `74d289501e8a7660a13ac8669fcf82b5f0a8071c42deff2ffe20282ee7094d66`.
- Coverage unchanged: 30 source-linked story identities, 520 queued catalogue slots, 126 exact Pāli lines, 90 source receipts, 142 scoped character appearances (131 paragraph-pinned), zero confirmed historical identifications. JA28 four unresolved Sinhala lines; zero fully proofread complete books. Verification report SHA-256 `0eb419947a36a88ee0abf4a0590db42dd410c9ee8b9202161bf6c54cff952ac3`. No new corpus/source/queue changes.
- Next: existing hourly :15 UK staged roadmap, Verify 1 Line → Saṃsāra Thread → public read-only MCP. Stage 1 and Stage 2 are local prototypes only; no release or source-ingestion claim.

### 22 December 2026, 21:11 UTC — JA1 and JA3 source reviews (verified release)
- Exact tested main commit [d73f032](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/d73f0321f3a53f6f5feedba64997b6d2f0c3105d), tree `00f8a4e3ddcb0cffbd1358bdbb79ab1243f749ab`, [PR #5](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/5). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51169147431), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51169189507), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51169899586), [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51169899527) all green. Transient upstream source responses recovered on exact retries without weakening gates. 84 tests, static build, independently reproduced source report and native desktop/mobile Chromium passed.
- All 407 OCR rows visually triaged at 280 DPI; JA1 310 (89 provisional, 210 uncertain, 9 nontext, 2 edition boundaries), JA3 97 (25 provisional, 70 uncertain, 2 nontext). Zero certified transcription rows; both remain summary-only. Independent exact reproduction of both prepared records, 52 English archive paragraphs, eight Pāli verse keys and 11 nonverse keys. Three pre-existing JA1 character roles now have exact English commentary paragraph pins (29/32/31), raising total from 131 to 134 of 142 scoped appearances. No new story, OCR correction, scan, source text, historical identity, queue or full reader.
- GitHub Pages 35/35 URLs byte-exact; ChatGPT Site v36 source `961722a5c0d28bedad3a4011dcb7d14599d63e11`, deployment `appgdep_6b2ae766fe9c8191b92c6de3f2eda4b6`, version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_fda36831da4881919f17412929c8356f` at 21:11:13 UTC: 35/35 live URLs checked, 33 byte-exact and two HTML normalized only for observed Cloudflare hosting script. Manifest SHA-256 `6342d95bdf2eb1471bedf2ca456543726a8d40582b8eac32a19c7806a9be44c5`; generated verification report SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- Current coverage: 30 indexed story identities, 520 queued, 126 exact Pāli segments, 90 primary source receipts, 142 scoped appearances, 134 paragraph-pinned, 0 historical identity links, 0 fully verified complete books, JA28 provisional with four unresolved lines and 29 summary-only stories. Existing staged roadmap unchanged.

### 22 December 2026, 21:21 UTC — Stage 1 Verify 1 Line (verified release)
- Exact tested [main commit](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/07f8be6a774978bf2e1773814d8d033079754a82), tree `b4e32229879f3a599c6e6dab4a168d9ba0ac72de`, [PR #6](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/6). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172065914), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172122466), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172507828) and [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172507794) passed. All 87 unit tests, exact source audit, static build and three native Chromium suites green. Native tests cover the bilingual modal, exact GitHub Issue URL metadata, 280-DPI original, focus/Escape, 1440/390 viewport, existing reader/hero and measured Day/Night contrast (new modal/control minimum 15.848:1 / 13.429:1).
- All four published JA28 unresolved rows expose bilingual proposal controls. Original 280-DPI pinned page is shown with no guessed crop, original OCR and current provisional reading separated, editable Sinhala and optional note. The reader generates an editable **public GitHub Issue draft only**, bound to exact story/line/original OCR/proposal and PDF/facsimile hashes; no tracking, backend, automatic submission or approval, source edit or certainty promotion. Human and CI review required. Actual live modal v37 also checked on JA28 scene 3, line 138:13: pinned original, editable Sinhala, separate OCR and exact prefilled issue URL metadata verified (no link opened or issue submitted).
- [GitHub Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/) 36/36 URLs byte-exact. [ChatGPT Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) v37 source `566c946512fcb90d3062702c9a8e2f65246c2a2c`, deployment `appgdep_6b2ae9e29054819183f30e98d12a0abc`, version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_f28297da11e88191aa4cdda78d6540cd`, 21:21:48 UTC. Site 36/36 verified, 34 byte-exact and two HTML exact after only the observed hosting script normalization. Exact 35-file manifest SHA-256 `1f8ac32509d36ccf99210750a4ea72a1705aad6be3c8a820dd01cc807fe41823`, report SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`, new module SHA-256 `9e21fe7db9a8581024999d4b6afeae8dc5552b83785c91f86c5b8ed772392577`.
- All source data, 407-row JA1/JA3 audits, 134 paragraph pins, four JA28 OCR uncertainty flags, 30 source-linked stories and 520 queued titles unchanged. Zero fully verified complete books; JA1/JA3 remain summary-only. Stage 2 Saṃsāra Thread next eligible hourly :15 UK run; MCP follows verified Stage 2. Bulk new-story ingestion paused.

### 22 December 2026 — JA4/JA5/JA6 metadata-only source-audit candidate
- Exact latest Stage 1 release-record main base [630e1bb](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/630e1bb18d496912b44cd868f9cafb4690fd835b); Stage 1 already verified live v37. No change to Stage 1 proofreading controls, source text, story/canonical catalogue data, full-reader state, graph, queue or deployed UI bytes. Separate feature/PR/main/live gate still required; no release asserted.
- Complete quote-free row audit with exact original PDF/OCR hashes, row IDs, row SHA, bounding boxes, confidence and visual notes. JA4 314 (93 provisional, 209 uncertain, 10 nontext, 2 boundaries), JA5 116 (25 provisional, 86 uncertain, 3 nontext, 2 boundaries), JA6 158 (18 provisional, 136 uncertain, 2 nontext, 2 boundaries). All source scopes locally replayed from exact pinned OCR; canonical verse IDs, nonverse keys, English archive and existing scoped appearances and catalogue fingerprints rechecked. All five remain summary-only.
- Cumulative including existing JA1/JA3: 995 rows at 280 DPI, 250 provisional lexical support, 711 uncertain, 26 nontext, 8 boundaries, zero certified transcription rows; 139 English paragraphs, 20 canonical Pāli verse IDs, 26 nonverse IDs checked. Existing 134 of 142 commentary appearances retain their pins. No new actor, narrative quote, image, historical claim or source redistributed. The earlier verified release remains recorded independently above. See [JA4](JA4_SOURCE_REVIEW.md), [JA5](JA5_SOURCE_REVIEW.md), [JA6](JA6_SOURCE_REVIEW.md).

### 22 December 2026 — JA4/JA5/JA6 source-audit metadata release (verified main, unchanged production)
- Exact tested main commit [f1cadd1](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/f1cadd1184fc30e9570dc4e8762774a9e098d5ba), tree `f9067a339b75b086da5bc1c91c3788d45d8b575d`, [PR #7](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/7). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51175316052), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51175362247), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51175747377), [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51175747290) succeeded. Pages attempt 1 failed on the existing JA7 upstream title-boundary verifier; attempt 2 passed the same pinned gate without source or code changes.
- 90 tests, complete source verifier and native Chromium checks passed. Exact source report SHA remains `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`; all 35 generated files byte-identical to Stage 1. GitHub Pages 36/36 routes exact; ChatGPT Site v37 retained and verified 36/36 routes (34 exact, two HTML only after removing observed Cloudflare challenge injection). No Site deployment needed.
- Five existing summary-only stories now have 995 visually triaged source OCR rows (250 provisional lexical supports, 711 uncertain, 26 non-narrative, eight boundaries), zero certified transcription rows; 139 English archive paragraphs, 20 canonical verse IDs, 26 nonverse IDs checked. JA28 remains only provisional full reader; all four unresolved readings and 134 of 142 exact existing commentary pins unchanged. No new story, source transcription, graph, route, historical identity, queue or proofreading promotion. Stage 2 stays separate.

**JA7–JA9 verified source-audit and citation-display release ([PR #8](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/8), not reader-ready):** [JA7](JA7_SOURCE_REVIEW.md), [JA8](JA8_SOURCE_REVIEW.md), [JA9](JA9_SOURCE_REVIEW.md) add 171 visually triaged rows: 54 provisional, 100 uncertain, 11 nontext, six edition boundaries; zero certified. Including prior JA1/3/4/5/6 audits, cumulative visual triage is 1,166 rows (304 provisional, 811 uncertain, 37 nontext, 14 boundaries), 169 English commentary paragraphs, 32 canonical Pāli verse and 41 nonverse IDs. All eight remain summary-only. One display-only JA7 locator correction (paragraph 11 to exact structured pin 12) changes no receipt hash or character scope.

### 22 December 2026, 21:58 UTC — JA7–JA9 source review and exact citation display (verified release)
- Exact tested main [66d63d2](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/66d63d23b53e636646fd226cf7b5d82260c69305), tree `02bf36f8cabe93d66cec34791d13936e429f681c`, [PR #8](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/8). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51178972457), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51178981254), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51179287339), [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51179287340) all green; main Verify passed unchanged on attempt three and Pages on attempt two after transient unpinned upstream responses. Earlier native CI caught the Sinhala bounded-locator omission; the correction retained structured receipt equality and was reverified. 95 unit tests, exact source report, build and native desktop/mobile Chromium passed.
- 171 newly inspected rows: 54 provisional visual lexical support, 100 uncertain, 11 non-narrative, six edition boundaries; zero certified. Cumulative eight existing summary-only stories: 1,166 rows, 304 provisional, 811 uncertain, 37 non-narrative, 14 boundaries, zero certified. 169 bounded English archive paragraphs, 32 canonical Pāli verse IDs and 41 nonverse IDs checked. No new source text, scan, transcription, story, graph connection, historical identity, queue or reader promotion.
- JA7 Kaṭṭhavāhana citation display now matches exact existing structured paragraph 12, not 11; SHA-256 receipt unchanged. Sinhala locale renders both exact archived and bounded Chalmers locator templates only when the verified structured paragraph matches; unknown/mismatched/missing pin falls back to original raw locator. English preserves edition wording. Native CI and live asset bindings verify both.
- GitHub Pages 36/36 URLs byte-exact; ChatGPT Site v38, source `2513b42aee036de39729e9cd75a8570b35b59b01`, version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_d49b5ba629188191be41c331b3d2dcd3`, deployment `appgdep_6b2af2969f90819184c7a4fccb2efc25` at 21:58:56 UTC: 36/36 URLs verified (34 byte-exact; two HTML pages byte-identical after removing only observed hosting-injected challenge script). Initial cache propagation was rechecked on bare URLs. Static manifest SHA-256 `07d76d6d04523dfea8f96449eca293d3cfdafc5708bc24876e66a9b1cb3e1ccc`; generated report remains SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- 30 indexed stories, 520 queued, 126 exact Pāli segments, 90 primary source receipts, 142 scoped character appearances, 134 pinned commentary paragraphs, zero historical identifications, zero certified complete books; JA28 remains provisional with four unresolved lines. Stage 1 unchanged; Stage 2 separate pending roadmap.

**Stage 2 verified release ([PR #9](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/9)):** [Saṃsāra Thread](SAMSARA_THREAD.md) provides 48 independently paragraph-pinned traditional commentary stops across 28 existing stories, four character threads, localized 3D/2D evidence and an exact JA28 identification reader link. It does not create historical identities or chronology, promote new source text or alter the 134 existing commentary appearance pins, source report, Stage 1 or ingestion queue.

### 22 December 2026 — Stage 2 Saṃsāra Thread (verified release)
- Exact tested main [066c1907](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/066c19079a8e27cb6ee96f3309f16780a4dae3a6), tree `0876185530eb6979b2cfad6f085983d3a7464467`, [PR #9](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/9). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51185407158), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51185422613), [main Verify](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51186499222) and [Pages](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51186500125) all green. PR attempt three resolved transient upstream source errors without relaxing checks. 97 tests, exact source audit, build and native Chromium 1440/390, Day/Night, si/en and 3D/2D verification passed.
- 48 independently verified closing-identification stops across 28 existing stories: Bodhisatta 27, Ānanda 11, Devadatta 6, Sāriputta 4. Golden connecting thread, orbital camera transitions and accessible step-by-step timeline; reduced-motion uses immediate transitions. Each traditional commentary stop carries exact paragraph, SHA-256, short verified anchor and separate Pāli receipt. Only JA28 has the exact existing provisional full-reader identification scene; other stops remain summary-only. No historical identity or chronological sequence claim.
- GitHub Pages 38/38 URLs byte-exact; ChatGPT Site v39 source `363923acc194d31c9197aaf0a9f489e0734f1f08`, version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_74f20605eba481918f5db25a0c9fe4bb`, deployment `appgdep_6b2afa5bacc0819180ec6cbbfe38e12e`, 38/38 bare URLs matched (36 exact, two HTML after removing only known hosting challenge injection). Manifest SHA-256 `92630752159f3a6563350b4f2de1f6114ecc765677121a1814f57b005c6f2f5e`, registry `ae60b5bdd330ad461e605536e738ada023948400dffcfb9af2445e7eca1a1fbe`. Live asset checks verify byte binding; native interaction checks are from exact GitHub CI.
- Corpus, verification report `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`, 134 existing appearance pins, 1,166 source-audit rows, zero certified complete books, four unresolved JA28 lines, Stage 1 and 520 queued slots unchanged. Stage 3 read-only MCP next eligible hourly run (23:15 UK); no new story ingestion.

### 23 December 2026 — Run 2 open Puskola reader (verified main and live)
- Current verified Run 2 UI release: [fc4771a](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/fc4771a4a22f15a641761a9f47806c86911f52fe) ([PR #14](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/14)), ChatGPT Site v42 and GitHub Pages. All 98 tests, strict source verifier, static build, four native Chromium suites and exact feature/PR/main CI gates passed. Both public hosts matched 42/42 bare URLs (41 static assets plus homepage). Exact tree `026295b9ec300b95ee1a5602f806491d103575b9`; [feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51208068458), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51208128818), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51212105428), [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51212105395). 
- Shared genuine StPageFlip portrait and spread reader uses measured exact-text pagination, repeated matched current scene art, top lacquer board, binding holes/cord, layered palm-leaf edge, sticky reader navigation and page scrubber, logical folio/page numbers, font size, bookmarks, Day/Night and existing separate source drawer. Keyboard, corner drag and reduced-motion horizontal swipe retained. The new native acceptance verifies exact source reconstruction and no page overflow at 1440 and 390 px in si/en and both themes. Active-control contrast minimum 16.804:1 Day / 13.429:1 Night. Existing real WebGL, 2D fallback, six projected labels, Saṃsāra and Verify 1 Line regression suites unchanged, all green.
- Pages 42/42 verified (42 exact, 0 known hosting script only); ChatGPT Site v42, 42/42 verified (40 exact, 2 known hosting script only), source `b6ac45da356883bdbee76046c15aae2680c5b9bb`, version ID `appgprj_6b28e49e6fec8191976c976419363f86~appgver_eb99693af5e881919e9d778ce848e838`, deployment `appgdep_6b2b1b0179f48191807a9bb2fc64f1ac` at 2026-12-23T00:51:23.679915Z. Exact candidate manifest SHA-256 `419cec1b6f7c9ecb24fcda6e713098674a89da044c64c4a787cb160488edd88f`. Actual live reader checks: Managed production browser passed on both public hosts: JA28 Sinhala StPageFlip landscape reader, tactile binding frame and matched art/text, page turn 3→4, Sinhala/English switch, source drawer and exact 137:21 Verify 1 Line draft-only link with original 137.webp facsimile; no desktop horizontal overflow. Direct headless public-URL eight-combination suite timed out before DOM readiness on both hosts (browser-environment limitation); all eight native combinations passed against exact tested build/main CI.. All generated report bytes unchanged, SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`. HTML normalization removes only observed appended Cloudflare challenge script and verifies the complete remainder byte-exact.
- 30 indexed story identities, 520 queued catalogue slots, 126 Pāli segments, 90 primary receipts, 142 scoped appearances, 134 paragraph-pinned, zero certified complete books or historical identities. JA28 remains the sole provisional full reader, all four unresolved lines retained; four existing labelled scene-art assets across six JA28 scenes, 29 existing summary-only stories use labelled neutral decoration and lack story-specific artwork. New [reader intake checklist](READER_INTAKE_CHECKLIST.md) gates every new book's source/illustration/reader readiness without inventing sources or certifying unverified OCR.
- Separate source-quality work remains a private, quote-free review candidate, not a published source release: JA11 audit inspected 91 OCR rows (59 provisional lexical, 17 uncertain, 10 tentative narrative correction, 3 nontext/header/noise, 2 edition boundaries; zero certified). Its six exact canonical verses, five nonverse keys, 14 commentary paragraphs, five actor paragraph receipts and three thread pins were checked privately. JA12 privately inspected 296 OCR rows with 29 tentative corrections and zero certified; four bilingual canonical references, 34 commentary paragraphs, three thread pins, Sinhala catalogue 016. No private source contents or new receipt changes are deployed. Art generation remains pending quota (next availability expected after 03:54:26 UTC); JA1/JA3 scene-source briefs and two optional archival plate preparations remain private; neither is a released illustration, and no image bytes were added. The 29 art-incomplete summary-only stories are not counted as illustrated until reviewed assets pass their own release gate.

### 23 December 2026 — Run 3 library/universe (verified main and live)
- Current verified Run 3 UI release: [9c2e942](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/9c2e9427d80657ba890e6f8c879d3b387f9366f7) ([PR #15](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/15)), ChatGPT Site v43 and GitHub Pages. All 100 tests, strict source verifier, static build, five native Chromium suites and exact feature/PR/main CI gates passed. Both public hosts matched 43/43 bare URLs (42 static assets plus homepage). Exact tree `6d0197be34b773b7a8316472c56e5ae7b1142657`; [feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51218414211), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51218466905), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51221606841), [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51221606944). Feature CI recovered on exact retry 2 after a transient archive pin fetch; the source gates were not weakened.
- All 550 original catalogue rows rendered in localized shelf/list, absolute 001–550 scrubber and title search. Queued titles expose precise catalogue metadata but do not open a fake story or source reader. Ten Pāramī headings are editorial navigation only: four exact bilingual existing correspondences (dāna 1, nekkhamma 2, paññā 8, khanti 4), six unmapped; no doctrinal attainment or newly inferred identity. JA316 is excluded from dāna because the verified Sinhala heading differs.
- Dedicated universe has genuine 550 stars and accessible 550-slot 2D map, 48 paragraph-pinned traditional commentary stops across 28 stories in four threads (Bodhisatta 27, Ānanda 11, Devadatta 6, Sāriputta 4), camera animation, pause/play, next/previous, exact bilingual/English commentary/Pāli evidence links and localized queued catalogue picker. Test confirms 10 Ānanda thread edges, exact Pāli verse and all three source links, playback JA9 to JA12 then Pause. Actual responsive acceptance: eight combinations (1440/390 × si/en × Day/Night), minimum library contrast 8.868:1 Day / 9.486:1 Night, universe 9.486:1 both; zero horizontal overflow or uncaught runtime exceptions. Previous native reader, hero and Verify 1 Line checks unchanged.
- Pages 43/43 verified (43 exact, 0 known hosting script only); ChatGPT Site v43, 43/43 verified (41 exact, 2 known hosting script only), source `bd6e5466d5795b4ae21de2a1e20f9cbd06f3cd89`, version ID `appgprj_6b28e49e6fec8191976c976419363f86~appgver_a75be142b9948191aea437385be83d09`, deployment `appgdep_6b2b289c36dc81919bfddce90fbda337` at 2026-12-23T01:49:25.609720Z. Exact build manifest SHA-256 `7450e0407137ee58ebad54963c62afb13a3902adb23522f55b94e8b8f4e3ff16`. Actual live interaction: Managed production browser passed on both hosts: 50-row shelf, 11 filter controls, exact dāna result 541 and two pinned source URLs, unmapped sīla empty, search/list, queued catalogue 550 without story link, accessible 550-slot universe, 10 verified Ānanda thread edges, JA6 commentary paragraph 23 and exact Pāli verse plus three source links, Next JA9 then Play JA12 and Pause, queued 550 metadata-only dialog and si/en switching, zero horizontal overflow. Managed browser used the supported 2D fallback (WebGL unavailable there); all eight native real WebGL combinations passed on exact tested build and main CI. Direct public-native eight-combination test timed out before DOM readiness on both hosts (browser-environment limitation).. HTML normalization permits only the observed hosting challenge script and requires byte-exact canonical HTML.
- 30 indexed stories, 520 queued slots, 126 Pāli segments, 90 primary receipts, 142 scoped traditional appearances, 134 paragraph-pinned, zero certified complete books or historical identifications. JA28 remains the sole provisional full reader with four unresolved lines, four existing scene assets across six scenes. No source data, receipts, uncertainty flags, queue or illustration bytes changed. Source report SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- Parallel source QA remains private and quote-free: JA13 audit screened 66 rows, 10 tentative corrections, zero certified; six Pāli/English verse IDs, 11 commentary paragraphs, five actor paragraph pins, one traditional thread and catalogue 017. No public source promotion. The separately prepared art registry candidate (JA1/JA3 labelled archival plates, 103 local tests, 16 actual responsive hero/reader checks, eight existing reader checks) is not this release; actual story-specific illustration readiness remains 1/30, candidate 3/30 only if separately reviewed and published. JA28 art/labels unchanged. Generation quota expected after 03:54:26 UTC. Parallel JA14 private QA screened 100 rows, 7 tentative corrections, zero certified; no new source or reader promotion. No source text or private proposal data published.
- Next dedicated 30-minute :15/:45 slot: Run 4 scholar reading desk and source/Verify 1 Line enhancements; no overlap with Tipiṭaka :00/:30. Separate read-only MCP PR #11 remains candidate and needs rebase and its own gate. Bulk new-story release remains gated by the reader intake checklist, source audit and both-host checks.

### 23 December 2026 — Living Sri Lankan hardcover (verified main and both hosts)

**Latest verified living-book release (23 December 2026):** [dbf5fb7](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/dbf5fb7548e745ec54c9ac05512664042a00977e) ([PR #16](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/16)), ChatGPT Site v44 and GitHub Pages. All 100 tests, strict source verifier, five native Chromium suites and feature/PR/main/Pages CI passed. Both hosts verified 43/43 URLs. Exact code tree `4faf1d65888dc3c1167368b887bd936893825ead`; [feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51297510579), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51297520083), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51298002421), [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51298001857).

- Genuine StPageFlip maroon/teak hardcover on the homepage, engraved gold liyawela corners, direct real corner drag, keyboard and page controls, aged cream paper, art + clearly marked new Sinhala/English educational summary and separately labelled canonical Pāli stanza (not a complete original translation). Open Full Book preserves the separate centered reader; compact 3D/2D/full universe controls, collapsed traditional journey, standing catalogue rail with honest summary/provisional/queued status and no harsh white status pills.
- Native desktop 1440px and mobile 390px pointer/touch corner gestures both produced an animated actual page turn. Five native Chromium suites, eight responsive locale/theme combinations, 57 upright books per shelf check, minimum shelf/rail contrast 6.14549:1, universe 9.48636:1; reader 16.804:1 Day/13.4286:1 Night, correction dialog 15.8475:1 Day/13.4286:1 Night. All 100 unit tests and static build passed. Source report hash unchanged; no source/queue/OCR/art changes.
- Actual managed production Site v44 at 1363×936 Sinhala Night: JA28 native corner pointer drag `accepted`, `animated`, page 1; the illustration, new summary and exact ja28:1.1 Pāli stanza displayed together in the first open spread. No horizontal overflow or navigation during preview, then Open Full Book opened the reader and preserved all four uncertain reading flags. Managed browser used supported 2D fallback; exact native CI passed real 3D, not an independent live WebGL claim.
- GitHub Pages 43 exact URLs (42 files plus bare home); ChatGPT Site 43 verified URLs, 41 exact and two HTML responses differing only by one 1,114-byte observed Cloudflare challenge script removed to recover the identical canonical HTML. Source `1556df887626e90e9e6b8f978adf03e487e77988`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_da305b2f32788191900f7e601c2aa9da`, deployment `appgdep_6b2b98550040819199a39ceff6de671d` at 2026-12-23T09:46:09.304542Z; build manifest SHA-256 `de3d5e1a34edda8fb2296d48f8288340331499f0321934ffe4f2e1b0ca10630e`, archive SHA-256 `7488cbd96ce8f29a8314ecc6bd8f8d216d19b109868bd258ba67f091c796add0`, unchanged verification report SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- 550 catalogue slots, 30 indexed (29 summary-only, JA28 provisional full reader), 520 queued; 126 exact canonical Pāli segments, 90 pinned receipts, 142 scoped commentary appearances, 134 paragraph pins, 48 traditional thread stops, zero certified full books or claimed historical identity. Public story-specific art remains 1/30. Existing-source QA and generated story-specific art are independent private candidates, not added to corpus or published in this release. Next: rebase and verify the art registry with this exact living-book UI, then the scholar desk and separate MCP release; bulk new-story intake remains gated.

## Verified editorial artwork v45 — 23 December 2026

[PR #17](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/17), exact main code `7cce58e9bff4a957fc04630aadde7cfa0a426800`, tree `d0f2147e5d7913282adf4f10cf0a94715020c6d9`: feature 51308752343, PR 51308762047, main Verify 51309373720 and Pages 51309373621 all green. All 108 unit tests, strict source verifier and static build passed; native Chromium six suites include 24 actual desktop/portrait × English/Sinhala × six-story checks. Settled StPageFlip page, actual hero/summary artwork, exact same-story image/alt/caption/credit/receipt disclosure, no overflow, closed-cover ornament, unchanged summary classification and explicit decorative fallback for uncovered JA8. An outdated detail-count test and a transient animated-page visibility wait were corrected without relaxing exact source/fit gates.

- Six original editorial WebPs for JA1/JA3/JA4/JA5/JA6/JA7 (960×640, 993,226 bytes total), plus two separately labelled public-domain archive alternatives (22,708 bytes). The registry has 12 entries and pins exact commentary paragraph SHA, source URL, image bytes, credit and bilingual labels. Actual art readiness 7/30 (including existing JA28), 23 gaps. Images are interpretations and are not historical evidence or source facsimiles.
- Source report unchanged SHA `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`; 550 catalogue slots, 30 indexed, 520 queued, 126 exact Pāli segments, 90 receipts, 142 scoped commentary appearances, 134 pinned paragraphs, 48 traditional thread stops, 29 summary-only, one provisional full reader (JA28), all four unresolved lines, zero certified full readers or claimed historical identities. No source data/queue/OCR changes.
- Site v45 deployment `appgdep_6b2ba6786dd08191998da8c72de299bb`, source `a4ec10feeaf05087f09e262cfc7402eb3d761cd9`, 2026-12-23T10:46:28.393198Z; archived source version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_382302788cec8191a567ce2385972deb`. Both public hosts verified 53/53 actual URLs (52 static files plus bare homepage), Pages 53 exact, Site 51 exact and two HTML responses differing only by the known host-injected challenge script. Artifact manifest SHA `0417e20dbe4ab27a6e8e703a4e79deabee2d05baa414cfcadc197881d7576878`, rebuilt exact illustration index SHA `03f1b77bb6c4a20e56b1a7f4173230c86d792b457361e4bdc6e89e4cad8f7c37`.
- Independently observed live Sinhala JA6 reader at 1363×936: actual next-page button showed page 2/4, visible same-story 960×640 artwork and localized non-historical AI-art disclosure, exact Chalmers ¶19/20 source link, no horizontal overflow, no provisional full reader promoted. Native exact main CI covers all responsive art/3D interactions. Next, separate staged JA8/JA9 candidate (not live), then scholar reading desk and read-only MCP. Bulk new-story ingestion remains gated.

## Verified JA8/JA9 editorial artwork v46 — 23 December 2026

[PR #18](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/18), exact main `dc2fde50d63c62475b725e45b9e67353083a6065`, tree `8ed5ed153057c2962d2bb62544a2cab991b00fce`. Feature 51313736372, PR 51313759243 (exact fail-closed transient publisher retry), main Verify 51318801129 and Pages 51318801240 passed. All 109 unit tests, strict source verifier and six native suites including 32 actual image/hero/summary cases, 1440/390 × EN/SI, same-story assets and captions, source disclosure, summary status, settled page height and uncovered JA10 fallback. No verification rule was loosened.

- JA8 King Gāmani remembers his teacher, anchored exact commentary ¶2 (abridged account); JA9 King reflects on his first grey hair, ¶5. Two source-grounded 960×640 original editorial WebPs total 291,522 bytes, exact image and archive/paragraph receipts pinned. Two prior public-domain archival alternatives remain. 14-entry artwork registry, actual art9/30, 21 gaps. No historical claim or misrepresentation as source facsimile.
- All source/graph/OCR and reader scope unchanged: 30 indexed, 520 queued, 126 exact Pāli segments, 90 receipts, 142 scoped appearances,134 paragraph pins,48 traditional stops,29 summary-only, one JA28 provisional full reader and four unresolved lines, zero certified full books or historical identities. Verification report exact `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`; illustration index `87abbd3b2f971c65cc9d5fcdae98d898aee50b1a7422641f3bf50e1c438a801c`.
- Site v46 deployment `appgdep_6b2bae7defc8819196fb958942e17852` at 2026-12-23T11:20:40.535662+00:00, source `3998149e5604cd324b8c297c0728976c0f87e249`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_521e9fbdb7a88191952f95fa7a0fe5d2`. 54 static files plus homepage: Pages 55/55 exact; Site 53 exact + two HTML host-only script normalizations, 55/55 verified. Asset manifest SHA `a8386964267daa51c25ecc87eaba63adff80b5076e917b021232a3ec1c0ade6b`.
- Managed live ja9 reader, language si, actual page turn, visible 960×640 exact illustration, source disclosure with commentary witness, summary-only and zero horizontal overflow. Exact native CI additionally covers all 32 cases. Next scholar desk Run4 is an independent candidate, JA10/JA11 next artwork candidate (neither currently live), separate JA12 source pin candidate. No new-story ingestion or Tipiṭaka changes.

## Verified Puskola Run 4: Scholar Desk v47 — 23 December 2026

[PR #19](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/19), exact code `e2428d7a7cf0f817d73f204f3bd9ac5297f19a25`, tree `8d1b59f9993b4cb714a7392cf891cd6645284324`, feature 51324045954, PR 51324054042, main Verify 51324849646 and Pages 51324849618 passed. 113 unit tests, strict source verifier and seven native suites, including 32 prior art cases and eight new actual Scholar cases (1440/390 × EN/SI × Day/Night). Minimum contrast 7.69:1 in Day and 8.14:1 in Night; no horizontal overflow. Native smoke test stale-document race fixed with fresh navigation timestamp, expected URL, theme and language; no app/provenance gate weakened.

- JA28 only, optional three-column Scholar Desk: exact 1928 280-DPI facsimile zoom with precise existing source SHA, separate canonical Pāli (six segments), 75 bounded provisional Sinhala rows in six scenes, independent eight Chalmers commentary paragraphs. No fictitious line alignment.
- Four already flagged lines retain uncertainty; exact visually pinned SVG crop coordinates for 137:21, 137:23, 137:37, 138:13 over unchanged facsimile. Correction link opens populated GitHub draft only; human/CI review required. Nothing is submitted or certified automatically. No summary-only story promoted.
- Managed live SI 1363×936 selected 138:13; exact PDF138 and 1550×2260 image loaded, crop viewBox15 779 1405 51, source/facsimile SHA and proposed-draft metadata matched, EN switch retained selected scene/proof/URL, actual returned book Page2/16. No issue opened/submitted. No overflow.
- Site v47 deployment `appgdep_6b2bb5ecc83c819189c41cfd78e1b797` at 2026-12-23T11:52:24.582765+00:00, source `487530af4fedd8cbafe49ee14bf529d491645bfc`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_4b78210360bc8191b6296871a840bacf`. 56 static files plus homepage, Pages57/57 exact; Site55 exact + two HTML-only host script normalizations,57/57 verified. Manifest SHA `37eebd81a3c67a1062a79053cbc147ffb03f36c1d84b13560dede4ec9101a132`. Source report unchanged `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`; nine illustrated stories,21 gaps remain live. Private cumulative17 art candidate is not a live claim.
- 30 indexed,520 queued,126 exact Pāli,90 source receipts,142 scoped appearances,134 paragraph pins,48 traditional stops,29 summary-only, JA28 provisional full reader/four flags,zero certified and no historical identity claim. Next independent JA10/JA11 art and JA12 character receipt candidate; other art staged privately. New-story intake remains gated, separate MCP candidate not yet live. No Tipiṭaka change.

## Verified JA10/JA11 original editorial artwork v48 — 23 December 2026

[PR #20](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/20), exact code `339a15a54067aa255188a7785f7bbe8b0a6644de`, tree `e7b4d9d0857d43923234672a144e65200458178e`, feature 51329651673, PR 51329733902, main Verify 51331626262 and Pages 51331625930 green. Exact feature reruns for transient Chromium startup and external JA547 publisher witness failures; all source checks remained fail-closed. 115 unit tests and seven native suites, including 40 actual illustration cases in 1440/390 × EN/SI, correct canonical JA12 to Sinhala catalogue016 uncovered fallback and all eight Scholar Desk cases. No source gates loosened.

- JA10 ascetic peace and explanation of happiness (commentary ¶8,10,11), JA11 Lakkhaṇa leads herd safely by night (¶10); each 960×640 original AI editorial WebP with exact pinned paragraph and artwork hashes, bilingual captions and accessible alt, 293,022 added bytes. Eleven of 30 indexed stories now illustrated, 19 live gaps, 16 registry entries incl historical alternatives. No reuse or misrepresentation as historical evidence.
- All 30 indexed,520 queued,126 exact Pāli,90 receipts,142 scoped appearances,134 actor paragraph pins,48 tradition stops,29 summary-only, JA28 provisional full reader and four OCR uncertainties, zero certified unchanged. Scholar Desk remains unchanged. Source report `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- Site v48 deployment `appgdep_6b2bbe814d9c8191828accfc1ec83934` at 2026-12-23T12:29:01.478843+00:00; exact source `f48ec676373c261e5a939ad3c69cf74cb509df4b`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_2ce5f42eeac4819191890a40bc3d5452`. 58 static files; Pages59/59 exact; Site57 exact plus two HTML host-only script normalizations, 59/59 verified. Manifest `37a2815a3943308046cc653921351d2f904f653cbad468d0605b4ffab333d900`.
- Live managed browser: Actual SI reader 1363×936 turned JA10 to page2/4, both 960×640 exact artwork images loaded and visible in their own story, bilingual provenance disclosure and commentary source links matched, next-story action selected JA11 and page turn displayed its distinct image, both summary-only; no full reader or overflow. No overflow or false full-book promotion. Next art JA13/JA14; private cumulative 23/30 candidate is not published. JA12 source-pinned character receipt update remains separate; bulk new-story intake remains gated. No Tipiṭaka changes.

## Verified JA13/JA14 original editorial artwork v49 — 23 December 2026

[PR #21](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/21), exact code `13e2d28ec288aea300e79d181ec2b3401ffa4534`, tree `3152f8564df27450f78cd358f1e17980a2842d0a`, feature 51336433996, PR 51336462574, main Verify 51337369495 and Pages 51337369419 green. Exact feature, PR, main and Pages CI passed; all source checks remain fail-closed. 117 unit tests and seven native suites, including 48 actual illustration cases in 1440/390 × EN/SI, correct canonical JA12 to Sinhala catalogue016 uncovered fallback and all eight Scholar Desk cases. JA14 legacy count16 normalization is limited to exact story/URL/pin URL/fingerprint/SHA and rejects negative cases; no source rules loosened.

- JA13 doe warns mountain deer (¶3/4), JA14 released wind-deer returns toward forest (¶13/15); each 960×640 original AI editorial WebP with exact pinned paragraph and artwork hashes, bilingual captions and accessible alt, 295,164 added bytes. Thirteen of 30 indexed stories now illustrated, 17 live gaps, 18 registry entries incl historical alternatives. No reuse or misrepresentation as historical evidence.
- All 30 indexed,520 queued,126 exact Pāli,90 receipts,142 scoped appearances,134 actor paragraph pins,48 tradition stops,29 summary-only, JA28 provisional full reader and four OCR uncertainties, zero certified unchanged. Scholar Desk remains unchanged. Source report `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- Site v49 deployment `appgdep_6b2bc5b576948191b48159bb04e107e7` at 2026-12-23T12:59:44.950654+00:00; exact source `d936b50a1b9236fdfed0e09324f7a2c4be578896`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_e44fab0b360c819184c18c56dd971f78`. 60 static files; Pages61/61 exact; Site59 exact plus two HTML host-only script normalizations, 61/61 verified. Manifest `efdb137c7bb1a9684b4fd4a14db43a696f071563b345e795f5d335415d4bd70d`.
- Live managed browser: Actual SI reader 1363×936 in family reading mode, JA13 USJ017 pageturn visible distinct 960×640 doe warning art and exact ja13 commentary source, adjacent JA14 USJ018 pageturn visible distinct deer return and exact ja14 source. Both summary-only, no full-reader promotion or overflow.. No overflow or false full-book promotion. Next art JA15/JA16; private cumulative 29/30 candidate is not published. JA12 source-pinned character receipt update remains separate; bulk new-story intake remains gated. No Tipiṭaka changes.

## Verified JA15/JA16 original editorial artwork v50 — 23 December 2026

[PR #22](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/22), exact code `cb7ba9837e7127b42fccf759b35fb49e4794d80a`, tree `f2874ae8b25db35362fc9e989bece286cc749253`, feature 51342471571 (job 158616976057), PR 51342508873 (job 158617099101), main Verify 51343273452 (job 158619743379) and Pages 51343273456 (job 158619744471) green. Exact source and integrity gates, 118 unit tests, seven native suites including 56 artwork cases in 1440/390 × EN/SI and eight Scholar Desk cases. JA12 USJ016 remains the tested negative fallback; JA14 exact legacy archive-count rule unchanged.

- JA15 mother requests deer teacher's lesson (¶4, exact 8-paragraph archive, four character receipt anchors); JA16 safe return to mother (¶11,15, exact 16-paragraph archive, five character receipt anchors). Two original 960×640 editorial WebPs add 340,728 bytes, each with localized alt, caption/credit, exact pinned archive and artwork digest. Fifteen of 30 indexed stories now illustrated; 15 live gaps; 20 artwork registry entries incl archival alternatives. Prior 13 story records unchanged.
- 30 indexed, 520 queued, 126 exact Pāli segments, 90 receipts, 142 scoped appearances, 134 actor paragraph pins, 48 tradition stops, 29 summary-only, JA28 provisional reader and four OCR uncertainties, zero certified remain unchanged. No source/graph/queue edits. Report `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- Site v50 deployment `appgdep_6b2bd0af73fc8191b1173b3834ba7923` at 2026-12-23T13:46:35.897457+00:00; exact source `8f5abbfd49d2a0bc0ac520035f80b0565cc93365`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_ba4b45f44ee48191bbc0d90f2914675e`. 62 static files / 6,510,615 bytes, 63 public routes per host. Pages 63/63 byte-exact; Site 61 exact plus two HTML-only normalizations of the known hosting-script insertion (63/63 verified). Both hosts delivered byte-exact font payloads; the Site reports four WOFF2 files as application/octet-stream (recorded, not a source mismatch). Static manifest SHA-256 `050e0a68738a43ad4a009e84265ad9724408d80a30da203f9d66fdeb28942d65`. Archive `918025f0b38516e08203356dcd1227ca62df4b8cb0b9f7fc9a9b65c2ab18131d` (5,023,394 bytes); storage `70352699fd114d8f2f6e664839c2348052aaea27d02f7ea272e3773548a8be78` (6,563,840 bytes). Live route report SHA-256 `bdb0bcd3e149c815a4301148db256a37c39acaf503f7943ff986991728205823`.
- Live managed browser: Actual SI reader at 1363×936: JA15 USJ019 page 2/4 showed the distinct, loaded 960×640 mother asks teacher illustration, exact archive ¶4 in art details, and same JA15 source link; adjacent JA16 USJ020 page 2/4 showed distinct return-to-mother art and exact archive ¶11,15. Both summary-only, explicitly editorial AI art, not historical evidence; no horizontal overflow. The next art candidates remain unpublished until their own exact CI and live gates. Ingestion remains paused. No Tipiṭaka changes.

## Verified JA17/JA18 original editorial artwork v51 — 23 December 2026

[PR #23](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/23), exact code `5c7699c45cabac700ceab50881179d50920da523`, tree `95389803890289b63ecc3424c3daa9938105580b`, feature 51349905225 (job 158642579427), PR 51349932009 (job 158642675100), main Verify 51353714286 (job 158655663534), Pages 51353714292 (job 158655664021) green. Exact source and integrity gates, 119 unit tests, seven native suites including 64 artwork cases in 1440/390 × EN/SI and eight Scholar Desk cases. JA12 USJ016 remains the tested negative fallback; JA14 exact legacy archive-count rule unchanged.

- JA17 hermit reconciles lion and tiger (¶5,7, exact 8-paragraph archive, five character receipt anchors); JA18 students question laughing/crying goat by riverbank (¶4, exact 11-paragraph archive, four character receipt anchors). Two original 960×640 editorial WebPs add 307,742 bytes, each with localized alt, caption/credit, exact pinned archive and artwork digest. Seventeen of 30 indexed stories now illustrated; 13 live gaps; 22 artwork registry entries incl archival alternatives. Prior 15 story records unchanged.
- 30 indexed, 520 queued, 126 exact Pāli segments, 90 receipts, 142 scoped appearances, 134 actor paragraph pins, 48 tradition stops, 29 summary-only, JA28 provisional reader and four OCR uncertainties, zero certified remain unchanged. No source/graph/queue edits. Report `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`.
- Site v51 deployment `appgdep_6b2bd90011708191abfefd35e3212470` at 2026-12-23T14:22:03.967678+00:00; exact source `712385b65346a0c1434d128b188a08e9847a9a45`, saved version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_31dd701785cc819192809a55a4c27a7f`. 64 static files / 6,829,817 bytes, 65 public routes per host. Pages 65/65 byte-exact; Site 63 exact plus two HTML-only normalizations of the known hosting-script insertion (65/65 verified). Both hosts delivered byte-exact fonts; 4 Site WOFF2 MIME values: application/octet-stream; Pages: font/woff2. Static manifest SHA-256 `a005b569b8624650613668309d11f232b8572276338feff1760f542b5081600c`. Archive `0f944398a12c85ddc60b5ddb2270852fb5d39108888e0ef7bf32737161eb012e` (5,331,544 bytes); storage `4e600b88ebcd0b5391bc32b0619d927662fe8901a00cc29cf87093be5006ce05` (6,881,280 bytes). Live route report SHA-256 `ef62fcdc376233978b0cd760b1c358bd0a455c177a582c938d25031402e6124e`.
- Live managed browser: Actual Sinhala managed browser 1363×936: canonical JA17 USJ012 page 2/4 had visible loaded 960×640 hermit reconciling lion and tiger art; art details exact commentary ¶5,7 and JA17 archive URL. Direct JA18 selection from visible catalogue (not numerically adjacent) opened USJ021 page 2/4, distinct loaded 960×640 goat and students at river illustration, exact ¶4 archive link, no graphic harm. Both real page turns, modern story summary and labelled AI editorial artwork, not historical evidence; no horizontal overflow. Next reviewed artwork only after exact CI and live gates. Ingestion remains paused. No Tipiṭaka changes.
