# JA4 existing-story source audit — Cūḷaseṭṭhi Jātaka

**Review status:** complete source-row visual triage, not complete transcription/proofreading. No new story, reader promotion, character identity, graph claim, or source redistribution.

## Pinned independent witnesses

- Canonical Bilara witness: exact pinned SHA-256 matches the existing JA4 story receipt; whole selected four-line stanza `ja4:1.1–1.4`. The other five IDs (`ja4:0.1–0.4, ja4:2.1`) remain nonverse. No extra canonical stanza inferred from commentary.
- Chalmers, *The Jātaka* I (1895), story 4: existing pinned normalized archive fingerprint matches 47 paragraphs and the English pages 15–20 / Fausbøll markers 114–123. All five existing JA4 character appearance receipts passed their exact paragraph evidence checks. The earlier witness's differing paragraph count is not treated as equivalent.
- USJ catalogue: exact pinned row 004 matches existing catalogue identity. The university catalogue is a separate witness, not proof of text equivalence.
- Sinhala 1928 print: [library source](https://tipitaka.lk/library/1878), PDF SHA-256 and OCR object SHA-256 match the existing full-book-preparation witness. The complete machine-row scope was decoded directly from that exact pinned OCR object; every original row digest, bounding box, confidence and position was verified against the private local source. Public audit contains only metadata, not source transcription.

## Native Sinhala boundaries and visual review

PDF p79 OCR row32 (decorated JA4 title) through PDF p87 row10 (story closing sentence), inclusive. Next decorated JA5 heading p87 row12 is explicitly excluded. Compared all 9 scanned pages at 280 DPI and all 314 in-scope machine rows. The quote-free ledger records exact original row hashes, bounding boxes, confidence, visual classification and notes, and page-image digests.

| Classification | Rows |
|---|---:|
| Provisional visual lexical support; character-level proofread still needed | 93 |
| Uncertain glyphs | 179 |
| Uncertain marginal intrusion | 21 |
| Auxiliary Pāli quotes requiring independent transcription | 8 |
| Unresolved OCR resegmentation | 1 |
| Non-narrative header/ornament/signature/scan artifact | 10 |
| Title and closing boundaries | 2 |
| **Total** | **314** |

Four low-confidence machine rows (79:33, 82:0, 82:2, 83:0) remain explicitly classified; high OCR confidence does not confer exactness. The 314 rows include features such as overlap, running titles, printer marks and symbols; no row silently disappeared. **Zero fully proofread rows.**

## Specific source findings

- PDF82:1 and 82:3 contain an auxiliary Pāli passage in the present-life commentary; OCR row82:2 partly overlaps the opening form and is not another independently attested line. PDF83:18–23 contains three auxiliary Pāli passages concerning passion, aversion and delusion as dust; ink/marginal strokes impede the exact reading. They are distinct from the canonical JA4 stanza.
- PDF83:11–12 and 83:30–31 give commentary context concerning conditioned phenomena and impermanence; their uncertain glyphs remain flagged. The traditional attainment narrative nearby is textual evidence of this witness, not a historical verification.
- The present-life frame passes to the past story at PDF85:18–19. PDF87:0–3 visibly renders the canonical stanza's small-flame/wealth-growth simile in Sinhala prose (sense-level support); this does not establish exact four-line 1:1 alignment. PDF87:6–10 closes the narrative with its traditional identity linkage. Existing character-role receipts were checked independently against Chalmers, not created from these uncertain rows.
- Several commercial quantities and old conjunct spellings are especially vulnerable to damaged ink and OCR segmentation. No numerical or semantic claim was added from them.

## Remaining requirements

Independent careful Sinhala transcription/editorial adjudication, followed by verification of character-level text against the facsimile; explicit review of auxiliary quotations, overlapping OCR, commercial quantities, proper names and ornate headings. PDF/modern OCR rights are not assumed merely because the underlying narrative is premodern or this printing is dated 1928. Redistribute neither manuscript scans nor archival OCR/prose without confirmed rights; public audit is quote-free. Existing summary-only/full-reader state remains unchanged.

Ledger: [JA4 row ledger](../packs/source-reviews/ja4-row-ledger.json). Its committed regression test verifies coverage, order, digest inventory, metadata and unchanged source identities. The original exact source replay was performed locally, not claimed to be rerun by this metadata-only CI test.
