# Per-story full-reader release contract

**Verified live implementation, Site v61 (24 December 2026).** A full reader is an independently released source edition; a modern summary, canonical verse, source catalogue entry, illustration or source-review ledger alone does not qualify. Existing corpus, artwork, source receipts, and provisional OCR flags are unchanged.

| Story | English | Pāli | Sinhala |
|---|---|---|---|
| JA28 | Complete 1895 public-domain edition; 8 exact paragraphs | Exact canonical stanza | Historic OCR reading; 75 visually compared source rows; four unresolved readings (137:21, 137:23, 137:37, 138:13) |
| JA3 | Complete 1895 public-domain edition; 15 exact paragraphs | Exact canonical stanza | Separately labelled modern draft; historical source remains link-only (97 reviewed rows, 70 uncertain, 0 certified) |

The other 28 currently indexed stories remain summary-only. New editions must have verified independent source/rights evidence before registration; no inherited approval or synthetic text can promote a story.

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

**JA1 next reader candidate:** same manifest adapter, 37 complete Chalmers paragraphs and separately labelled modern Sinhala draft, optional historic boundary count and existing editorial art. A third on-demand payload has no impact on startup `stories.json`; tests retain a genuinely summary-only JA4 and check all three byte-exact aliases. See [JA1 reader evidence](JA1_READER.md). Candidate until release gates pass.
