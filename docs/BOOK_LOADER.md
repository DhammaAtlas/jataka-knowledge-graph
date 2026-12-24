# Per-story full-reader release contract

**Verified live implementation, Site v65 (24 December 2026).** A full reader is an independently released source edition; a modern summary, canonical verse, source catalogue entry, illustration or source-review ledger alone does not qualify. Existing corpus, artwork, source receipts, and provisional OCR flags are unchanged.

| Story | English | Pāli | Sinhala |
|---|---|---|---|
| JA28 | Complete 1895 public-domain edition; 8 exact paragraphs | Exact canonical stanza | Historic OCR reading; 75 visually compared source rows; four unresolved readings (137:21, 137:23, 137:37, 138:13) |
| JA3 | Complete 1895 public-domain edition; 15 exact paragraphs | Exact canonical stanza | Separately labelled modern draft; historical source remains link-only (97 reviewed rows, 70 uncertain, 0 certified) |
| JA1 | Complete 1895 public-domain edition; 37 exact paragraphs | Exact canonical stanza | Separately labelled modern draft; historic link-only (310 rows, 210 uncertain, 0 certified) |
| JA4 | Complete 1895 public-domain edition; 47 exact paragraphs | Exact canonical stanza | Separately labelled modern draft; historic link-only (314 rows, 209 uncertain, 0 certified) |
| JA5 | Complete 1895 public-domain edition; 17 exact paragraphs | Exact canonical stanza | Separately labelled modern draft; historic link-only (116 rows, 86 uncertain, 0 certified) |
| JA6 | Complete 1895 public-domain edition; 23 exact paragraphs | Exact canonical stanza | Separately labelled modern draft; historic link-only (158 rows, 136 uncertain, 0 certified) |

The other 24 currently indexed stories remain summary-only. New editions must have verified independent source/rights evidence before registration; no inherited approval or synthetic text can promote a story.

## Architecture

- `web/book-manifest.mjs` is a small static registry of eligible story IDs, exact canonical path, SHA-256, decoded size, quality adapter, three distinct reading layers, and source/edition policy. Manifest import does not fetch a book.
- `web/data/books/{id}.json` is the only tracked reader payload. JA3 and JA28 were moved without a byte change (31,196 and 68,862 bytes respectively).
- `web/book-loader.mjs` downloads only the selected eligible story, rejects unexpected redirects, mismatched length/hash, invalid UTF-8, story identity, quality or receipts, deduplicates concurrent requests, caches only validated immutable objects, and drops failed requests so the user can retry. Unregistered stories never request a full-reader payload.
- Quality dispatch is independent of story ID: historic OCR and modern source-separated drafts retain their distinct disclosure and validation. Existing source-specific audit scripts remain strict, and the modern adapter can be reused with a new independently verified edition policy. The synthetic third-book fixture is test-only and cannot be registered or published accidentally.
- `scripts/book-assets.mjs` verifies every source and copied payload before writing compatibility aliases at the previous `books/{id}.json` paths. The compatibility bytes are generated in `dist/`, not stored as a second tracked copy. Facsimile and illustration URLs remain unchanged.

## Add another independently reviewed edition

1. Prepare the exact published payload and preserve source edition fingerprints, separate reading layers, imagery rights/provenance, and all review uncertainty. Do not publish a protected historical transcription or facsimile without the appropriate rights.
2. Store one canonical JSON payload in `web/data/books/`; calculate byte length and SHA-256. Add one registry entry with the appropriate quality adapter and exact source/edition policy. Add independent, story-specific source/receipt gate tests.
3. Run unit tests, exact source verification, build and browser checks: home/summary views never fetch reader payloads; opening the chosen eligible story fetches just its canonical file; language changes and retries preserve the verified text and uncertainty. Check old aliases against canonical hashes.
4. Publish only after the review, tests and deployment gates pass; record actual public coverage and remaining review backlog separately.

## Verified release build impact

The verified local build contains 83 static files / 9,169,433 bytes, compared with the v60 baseline 79 files / 9,059,789 bytes. The +109,644 bytes include 100,058 bytes solely for preserving legacy direct book URLs; tracked payloads are not duplicated. The existing `stories.json` remains byte-identical (303,607 bytes). Feature, PR, main, Pages and native browser tests passed; both public hosts were independently verified. See [run history](RUN_HISTORY.md) for the exact build, test and live receipts.

**JA1 reader release:** same manifest adapter, 37 complete Chalmers paragraphs and separately labelled modern Sinhala draft, optional historic boundary count and existing editorial art. A third on-demand payload has no impact on startup `stories.json`; the v62 tests used then-summary-only JA4 and checked three byte-exact aliases; v63 tests use JA5 and check all four aliases. See [JA1 reader evidence](JA1_READER.md). Verified on both public hosts.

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
