# Jātaka Cosmos · පන්සිය පනස් ජාතක කතා

A Sinhala-first explorer for discovering Jātaka stories, exploring story characters, and reading the underlying sources. Traditional Sinhala catalogue numbers are kept separate from Pāli edition identifiers. Canonical Pāli verses, public-domain English commentary editions, the Sinhala catalogue, and newly written reading summaries are visibly distinguished.

[Live ChatGPT Site](https://jataka-cosmos.laceypigeon64.chatgpt.site/) · [GitHub Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/) · [AI review log](docs/UI_UX_REVIEW_LOG.md) · [Full UI/UX review pack](docs/FULL_UI_UX_REVIEW_PACK.md) · [Staged roadmap](docs/ROADMAP.md) · [Data coverage dashboard](docs/DATA_COVERAGE.md)

## Current data coverage (22 December 2026)

| Metric | Coverage |
|---|---:|
| Catalogue titles | 550 |
| Verified story identities | 30 (5.45%) |
| Queued catalogue slots | 520 |
| Exact Pāli segments / pinned source receipts | 126 / 90 |
| Story-scoped commentary appearances / paragraph pinned | 142 / 138 |
| Fully verified complete books | 0 |
| Source-complete provisional reader / summary-only | 1 / 29 |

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

**Latest verified release (23 December 2026):** [6a6f11f](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/6a6f11f3339a029b94ab2fd6b3cf8d3741abece2) ([PR #30](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/30)), Site v58 and GitHub Pages. JA12 USJ016 now has four exact existing traditional-commentary actor receipts (134→138 total paragraph-pinned appearances), with no new art or full text. 29/30 indexed stories illustrated; JA12 genuine decorative fallback remains. 127 tests, 112 native illustration cases, all eight Scholar Desk cases and both hosts 77/77 URLs verified. Source witness hashes, OCR flags, 29 summary-only stories and JA28 provisional reader unchanged. [Artwork registry](docs/EDITORIAL_ARTWORK.md) · [Scholar Desk](docs/SCHOLAR_DESK.md) · [UI/UX review pack](docs/FULL_UI_UX_REVIEW_PACK.md) · [Run history](docs/RUN_HISTORY.md).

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
