# JA6 source audit — Devadhamma Jātaka / Sinhala catalogue 006

**Existing story source triage complete, not full Sinhala proofreading.** No story ingestion, source receipt alteration, character-role or reader-status promotion.

## Exact witnesses

- Pinned Bilara canonical bytes: SHA-256 `673212b48221508fe0e67e8b49cc8176941efac379a3bf21c9322d10f7bdb79e`; four-line selected complete stanza `ja6:1.1–1.4`; five other IDs `ja6:0.1–0.4, ja6:2.1` classified as nonverse. Existing stanza independently checked against exact bytes.
- Chalmers I story 6, English pp24–27, Fausbøll I pp127–133. Exact pinned archive fingerprint `4a5e73169ae5a84323c8c76ad8ca36074c7d63b36952c09e3a965fbb678c13d9`, 23 normalized paragraphs; archive Pāli markers 127,128,129,132,133 (do not fill omitted markers) and English markers24–27. Existing four character appearance paragraph evidence pins all passed (19,15,12,20).
- University catalogue [006](https://dr.lib.sjp.ac.lk/handle/123456789/2156), normalized row SHA `c243b7af0e715d5e3b0ba1750a0d5a3673709cbc1cb641bef4542dd4ea25c04f`. Catalogue identity is distinct from full-text equivalence.
- [1928 Sinhala witness](https://tipitaka.lk/library/1878): recovered original public PDF and same OCR object from its advertised reader, both exact pinned SHA-256, after a cloud runtime restart. All 158 machine rows re-decoded and bound by exact row hash, coordinates and confidence; five visual page digests included in quote-free ledger.

## Scope and findings

Decorated title PDF90 row8, ending PDF94 row3 inclusive, next JA7 decorated title PDF94 row5 excluded. The next story's running header on page94 is not the actual story boundary. All five source pages at 280 DPI inspected and all 158 in-scope machine rows compared visually; reviewed page classifications recovered after restart against exact same pinned bytes. One low confidence row (90:9) is heading ornament, not prose.

| Triage status | Rows |
|---|---:|
| Provisional visual lexical support (not character-exact) | 18 |
| Uncertain glyphs | 131 |
| Uncertain marginal intrusion | 5 |
| Non-narrative ornament/print signature | 2 |
| Opening/closing boundaries | 2 |
| **Total** | **158** |

**Zero fully proofread rows.** Conservative uncertainty is intentional; confidence and sense-level reading do not establish exact transcription.

- PDF91:0–10 present-life frame includes contentment, seclusion, insight cultivation, effort, fear/shame language and the guardian's traditional prior-life period. These are commentary context, not independent canonical verses; worn glyphs and old conjuncts remain unresolved. Past-story begins PDF91:15.
- PDF92:16 and 92:20 are the unsuccessful answers (sun/moon; four directions). They must not be extracted as the teaching. Forest/pond setting is narrative, not modern geographic proof.
- PDF93:3–7 visually represents the Sinhala prose sense of the canonical devadhamma stanza: ethical restraint and wholesome qualities. It is not a demonstrated four-row alignment to Pāli `ja6:1.1–1.4`. PDF93:12–25 gives the distinct narrative contrast between knowing and practising, the youngest brother's rescue decision and both brothers' release.
- PDF93:26–29 gives guardian admonition concerning unwholesome/wholesome action, distinct from the canonical stanza. PDF93:39–40 gives four truths and traditional attainment narrative, not independently verified event or canonical extra stanza. PDF94:0–3 completes traditional identity linkage; proper names require separate proofread. No new historical/geographic claims or identity links were added from these passages.

The prior source preparation and remaining editorial tasks require character-level Sinhala adjudication (including uncertain ethical terms and quotations), facsimile checking, and verification of scan/OCR redistribution rights. Neither OCR source text, scan nor crop is published. Ledger [JA6 audit](../packs/source-reviews/ja6-row-ledger.json) contains only quote-free audit metadata and has deterministic regression coverage; CI test does not pretend to redownload the entire original source.
