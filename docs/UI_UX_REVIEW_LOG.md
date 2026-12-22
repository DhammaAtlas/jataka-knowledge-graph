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
- 550 numbered catalogue slots; 30 source-linked story identities; 520 queued. 126 canonical lines, 90 source references, 131 paragraph-linked commentary appearances.
- JA28 Nandivisāla full-text provisional reader: 75 original Sinhala lines visually reviewed, four uncertain readings remain. Not a fully certified Sinhala edition.
- 29 existing summary-only stories need upgrades. JA1 and JA3 source preparation: 52 English paragraphs, 8 canonical Pāli lines, 407 raw Sinhala OCR rows requiring proofreading. Do not present those public summaries as complete books.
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

### 22 December 2026 — Stage 1 Verify 1 Line (candidate, not live)
- Verified source-review docs base `b3dd195b3cba86676852fff36f8188f27a0313b0`. Existing four JA28 flagged rows expose localized proposal controls. The native dialog uses the pinned 280-DPI complete page, with full-page limitation rather than unverified crops, separate original OCR and provisional reading, and an editable draft GitHub URL with exact metadata. No submission or source write, tracking, automated review or change to 134 pins and OCR flags.
- 87 local unit tests and static build passed. Exact unchanged source audit and all three native Chromium suites passed against identical code and data at `d73f032`: new control contrast 15.848:1 Day / 13.429:1 Night, 1440/390, Sinhala/English, Escape and focus restoration. Existing hourly :15 stage sequencing, feature/PR/main CI and both live gates still mandatory.

### 22 December 2026, 21:21 UTC — Stage 1 Verify 1 Line (verified release)
- Exact tested [main commit](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/07f8be6a774978bf2e1773814d8d033079754a82), tree `b4e32229879f3a599c6e6dab4a168d9ba0ac72de`, [PR #6](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/6). [Feature CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172065914), [PR CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172122466), [main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172507828) and [Pages deployment](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51172507794) passed. All 87 unit tests, exact source audit, static build and three native Chromium suites green. Native tests cover the bilingual modal, exact GitHub Issue URL metadata, 280-DPI original, focus/Escape, 1440/390 viewport, existing reader/hero and measured Day/Night contrast (new modal/control minimum 15.848:1 / 13.429:1).
- All four published JA28 unresolved rows expose bilingual proposal controls. Original 280-DPI pinned page is shown with no guessed crop, original OCR and current provisional reading separated, editable Sinhala and optional note. The reader generates an editable **public GitHub Issue draft only**, bound to exact story/line/original OCR/proposal and PDF/facsimile hashes; no tracking, backend, automatic submission or approval, source edit or certainty promotion. Human and CI review required. Actual live modal v37 also checked on JA28 scene 3, line 138:13: pinned original, editable Sinhala, separate OCR and exact prefilled issue URL metadata verified (no link opened or issue submitted).
- [GitHub Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/) 36/36 URLs byte-exact. [ChatGPT Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) v37 source `566c946512fcb90d3062702c9a8e2f65246c2a2c`, deployment `appgdep_6b2ae9e29054819183f30e98d12a0abc`, version `appgprj_6b28e49e6fec8191976c976419363f86~appgver_f28297da11e88191aa4cdda78d6540cd`, 21:21:48 UTC. Site 36/36 verified, 34 byte-exact and two HTML exact after only the observed hosting script normalization. Exact 35-file manifest SHA-256 `1f8ac32509d36ccf99210750a4ea72a1705aad6be3c8a820dd01cc807fe41823`, report SHA-256 `af2babb1fb8aaf43136959f8dfd0d661d72261286d2959b8a7309dfed47a79d0`, new module SHA-256 `9e21fe7db9a8581024999d4b6afeae8dc5552b83785c91f86c5b8ed772392577`.
- All source data, 407-row JA1/JA3 audits, 134 paragraph pins, four JA28 OCR uncertainty flags, 30 source-linked stories and 520 queued titles unchanged. Zero fully verified complete books; JA1/JA3 remain summary-only. Stage 2 Saṃsāra Thread next eligible hourly :15 UK run; MCP follows verified Stage 2. Bulk new-story ingestion paused.
