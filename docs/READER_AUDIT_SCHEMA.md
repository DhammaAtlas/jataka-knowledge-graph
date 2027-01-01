# Normalized reader audit (schema 2) and JA3 pin cleanup

**Released:** Released 1 January 2027 as Site v77 from verified code `64c4083c19aaca1f657205607ac1dab3b6944a6a` via [PR #60](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/60). All 142/142 traditional commentary appearances have paragraph pins; 30 normalized reader records, 17 full/abridged lazy payloads and 13 summary-only. JA10 remains 0 provisional, 72 uncertain and 0 certified; no new title or historical identification. [Main verification](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/53061729542) passed its unchanged rerun (203 passed, one optional skip; complete desktop/mobile native smoke). 121 static files (10,491,588 B); 366 actual route checks across ChatGPT Site, Pages and Firebase: 364 byte-exact and two strictly recognized host-only HTML suffixes. One stale rollout response was rechecked byte-exact on the ordinary route. The custom-domain workflow succeeded; independent custom-host readback remains unverified.

## One lookup shape

`graph/verification_report.json` retains its top-level schema_version 1; the nested `full_book_audit.schema_version` is now 2.

- `full_book_audit.readers[id]` has one record for each of the 30 indexed canonical story IDs. Includes 17 registered full/abridged reader payloads (one JA28 provisional historic reader, fifteen complete new modern drafts, one JA8 abridged reader) and 13 summary-only records. Summary-only records explicitly have `reader_available:false`, zero complete-reader paragraph counts and no claim to historical Sinhala rights or glyph certification.
- Each record includes `story`, `reader_status`, `reader_available`, `quality`, `adapter`, `english_paragraph_count`, `modern_sinhala_paragraph_count`, `canonical_pali_lines`, `historic_sinhala_transcription_certified` and `source_scope`. Available readers retain all prior exact source/draft/visual audit fields **inside that story record**. JA28's 75 compared rows and four unresolved locators remain specific to JA28, not conflated with the other historic ledgers.
- `full_book_audit.linked_sources.ja462` is a separate 23-paragraph 1901 Rouse witness linked from JA8, not a 31st indexed story or another JA8 canonical verse source.
- Summary counters derive from these normalized records. Historic certification remains zero. The mixed old keys (`modern_translation_reader`, `jaN_modern_translation_reader`, `ja8_abridged_reader`, `ja8_linked_source`, and JA28 root evidence fields) are no longer used in the current report; historical release log snapshots are unchanged.
- Browser quality labels use the validated report; `bookManifest` remains the lazy-loader source of file/byte/hash policy. The browser and build both reject ID, scope, count, provenance or manifest mismatches. The offline report and queue have canonical JSON pointer references.
- Jātaka Cosmos currently has no MCP implementation/endpoint. An external client can use the same normalized static report contract; this cleanup does not invent or advertise a remote MCP service.

## JA3 source-backed appearance pins

The existing 1895 Robert Chalmers public-domain archive (title, native markers, all 15 paragraphs; fingerprint `458ec4cf27e546b6f8d487317609d2c349c1959f92ba809d93ab0a6e957416ac`) is already retained inside the pinned reader. The exact paragraph text hashes below are independently verified against that complete archive. Existing role claims and source receipts do not change. These are Traditional Commentary Appearances, not historical identity assertions.

| Existing actor ID | Exact archived paragraph | Receipt scope |
|---|---:|---|
| first-hawker | 8 | He recognizes gold, denies its value and leaves. |
| second-hawker | 10 | He gives his goods and money by agreement; the previous paragraph explains the revelation. |
| grandmother | 5 | Surviving household members and the family's bowl. |
| granddaughter | 6 | Dialogue proposing the bowl exchange, following the girl's request in paragraph 5. |

Verified release: 142/142 paragraph receipts; 90 source receipts, 126 exact canonical Pāli segments, 30 indexed stories and 520 queued unchanged. Every prior pin, complete reader payload, illustration, OCR row, thread and source hash stays byte-identical. The original offline candidate was not proof of hosted source access; the feature, PR and main CI subsequently passed the unchanged full source verifier.

## JA10 OCR diagnosis

The original JA10 ledger is byte-identical to its earlier quote-free source audit: `970a8195c1e3d2b88de7ab6cfdf94bec5f6ff8a7770b84a576aa78f14afa3515`. The 82 positions are 60 visually triaged-but-unresolved narrative rows + 12 narrative rows with provisional **unaccepted** character changes (14 proposals), 8 nontext positions, and 2 boundaries. This yields zero provisional accepted narrative readings, 72 uncertain narrative rows, zero certified. Do not interpret 0 provisional as a failed OCR engine or 72/72 unreadable glyphs.

| Source PDF page | Printed page | Narrative rows | Median OCR confidence | Min | Median bbox width | Median bbox height |
|---:|---:|---:|---:|---:|---:|---:|
| 98 | 32 | 20 | .9730 | .954 | 1490 | 58 |
| 99 | 33 | 38 | .9705 | .943 | 1483 | 56 |
| 100 | 34 | 14 | .9645 | .911 | 1490 | 55.5 |

All narrative bounding-box top coordinates strictly rise within each page. Across the 72 narrative rows, minimum confidence .911 and median .970; no narrative row below .9. Four low-confidence positions flagged in the original ledger are ornaments. Prior 280-DPI review pinned these image hashes and identified the actual decorated boundaries (PDF98:16 to100:14; next heading100:15, not running header). The abrupt print transition at 99:19–20 was observed in the original review; it must not be reconstructed from another edition.

No evidence for a gross page/crop offset in the existing ledger; however, exact facsimile glyph agreement and subtle pixel-offset diagnosis cannot be established from metadata alone. The original image was not freshly accessed. OCR confidence is not CER/WER or proof of correctness. No correction, row promotion, scope change, or OCR certification. See the quote-free machine-readable `packs/source-reviews/ja10-ocr-diagnosis.json`; its SHA and scope are included in `readers.ja10.ocr_diagnosis`.

## Gates

Offline checks use the already-attested sources, exact source hash and receipt matching, deterministic reader registry audit, all local unit tests, and byte-consistent build. The existing JA17 final-document independent source rechecks failed externally (HTTP503 / publisher challenge), and must not be bypassed or hidden. Historical proof requirements are unchanged. All full source and hosted feature/PR/main, Pages, ChatGPT Site and actual bilingual live checks remain mandatory. For v77, all required CI checks and three hosted asset readbacks passed. The earlier main native browser timeout is recorded; its unchanged rerun passed. JA18 remains pending. No new catalogue titles promoted.
