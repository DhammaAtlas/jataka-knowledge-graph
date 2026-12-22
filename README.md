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
| Story-scoped commentary appearances / paragraph pinned | 142 / 134 |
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

The current verified release is [66d63d2](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/66d63d23b53e636646fd226cf7b5d82260c69305) ([PR #8](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/8)), ChatGPT Site v38 and GitHub Pages. 95 tests, exact source gate, native browser regressions and all CI passed; both hosts verified 36/36 URLs. The [full review pack](docs/FULL_UI_UX_REVIEW_PACK.md) consolidates the release evidence. The [hourly staged roadmap](docs/ROADMAP.md) records Stage 1 complete, Saṃsāra Thread next at an eligible :15 run, then MCP. Bulk new-story ingestion paused.

See the [living UI/UX engineering and release log](docs/UI_UX_REVIEW_LOG.md) for verified changes, architecture, test and deployment links, source limitations and a reusable external design-review prompt. Future verified releases update this log with dated changes, coverage and review status.

## External design review

Start with the [UI/UX release review log](docs/UI_UX_REVIEW_LOG.md), [data coverage dashboard](docs/DATA_COVERAGE.md), [architecture](docs/ARCHITECTURE.md), [source register](docs/SOURCE_REGISTER.md) and [generated verifier report](graph/verification_report.json). Open the [Sinhala full-reader reference](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja28&lang=si#reader) and a [summary-only reader](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja3&lang=si#reader) for a truthful comparison. Every release updates the dashboard, UI/UX log, run history and verification metrics; the log includes a ready-to-use AI review brief.

**JA7–JA9 verified source-audit and citation-display release ([PR #8](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/8), not reader-ready):** [JA7](docs/JA7_SOURCE_REVIEW.md), [JA8](docs/JA8_SOURCE_REVIEW.md), [JA9](docs/JA9_SOURCE_REVIEW.md) add 171 visually triaged rows: 54 provisional, 100 uncertain, 11 nontext, six edition boundaries; zero certified. Including prior JA1/3/4/5/6 audits, cumulative visual triage is 1,166 rows (304 provisional, 811 uncertain, 37 nontext, 14 boundaries), 169 English commentary paragraphs, 32 canonical Pāli verse and 41 nonverse IDs. All eight remain summary-only. One display-only JA7 locator correction (paragraph 11 to exact structured pin 12) changes no receipt hash or character scope.

**Stage 2 candidate, release gate pending:** [Saṃsāra Thread](docs/SAMSARA_THREAD.md) provides 48 independently paragraph-pinned traditional commentary stops across 28 existing stories, four character threads, localized 3D/2D evidence and an exact JA28 identification reader link. It does not create historical identities or chronology, promote new source text or alter the 134 existing commentary appearance pins, source report, Stage 1 or ingestion queue.
