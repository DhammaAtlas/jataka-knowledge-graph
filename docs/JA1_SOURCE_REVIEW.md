# JA1 Apaṇṇaka Jātaka: source-quality review (22 December 2026)

**Status: scope reviewed, transcription not reader-ready; no new story, no full_verified claim.** This is a review of an already-indexed story, not a release of the next corpus item. Exact machine-readable metadata lives in [JA1 review registry](../packs/source-reviews/ja1.json). All coordinates use PDF page number and zero-based OCR line.

## Reverified sources
| Witness | Exact result |
|---|---|
| [Canonical MS/Bilara](https://suttacentral.net/ja1/pli/ms) | Raw file SHA-256 `82b19d970967a0769751e277909d273a9ff18bcd677159e88c05a46124721eb1`. Four exact segments ja1:2.1–2.4; all six additional nonverse keys explicitly classified (0.1–0.4, 1.1, 3.1). The homage is not part of the stanza. |
| [Chalmers 1895 archive](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja1.html) | All 37 normalized paragraphs, native Pāli page markers 95–106 and English markers 2–9, exact fingerprint `f61cc9543b86e1f284618060f205c8c374941c3cd6b570e5124520f353f8b936`. The archive record matches the prepared edition. Native markers are not claimed printed range endpoints. |
| [Sinhala university catalogue 001](https://dr.lib.sjp.ac.lk/handle/123456789/2151) | Exact indexed title/number/host/path fingerprint `675c8643d63d75c69d6a9888f4aac322ab21a21871938f68a315847c307a4eb9`. Modern Sinhala PDF remains link-only. |
| [1928 print, library 1878](https://tipitaka.lk/library/1878) | Fresh PDF matches all 914-page witness bytes: SHA-256 `cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390`. Original is image-only. Prepared OCR row-array SHA-256 `27af95d732bf50c8b57535c39b624ca91cbc5771ff18c73f2d8164988c3491e8` matches unchanged existing prepared record. The initial public OCR API attempt returned HTTP 403; a second independent retrieval during JA3 review recovered the exact same complete OCR object. Its SHA-256 is pinned and checked, all 914 page indices validated, and the JA1 preparation was replayed byte-for-byte (SHA-256 `361fd86ca0281cf36aa3e3573f33b336ba5000d0446435ed05f75343cd707f43`). No alternate OCR substituted. |

## Visual source scope
- Rendered and visually inspected all eight pages (PDF 67–74) at 280 DPI; per-page local render SHA-256 and row inventory recorded. Start is decorated title 67:6; closing identification ends 74:13; next decorated story title 74:14 must be excluded. The running header at PDF 74 names the next story although JA1 continues in the upper part of the page, so a page heading is not a story boundary.
- Sinhala 67:8–68:27 includes a collection prologue (Buddha biography and compilation framing) absent from the Chalmers JA1 opening. Preserve as a separate section; do not invent paragraph alignments. Story frame begins 68:28. The Sinhala prose includes extended doctrinal exposition; keep editions independent.
- PDF 73:26–27 are two printed Sinhala-script Pāli lines, not four individual MS segments. Both OCR lines contain character damage/misrecognition despite high confidence (0.978/0.913). No generated replacement or false 1:1 row split.

## OCR findings and next pass
The bounded preparation retains 310 raw OCR rows. All 18 selected rows were examined for structure or visible OCR defects, including all seven low-confidence rows, opening/closing checks and high-confidence controls. No full character-level row is certified as proofread. This was the initial selected-row pass. A follow-up [full visual row-comparison ledger](../packs/source-reviews/ja1-row-ledger.json) subsequently inspected all 310/310 rows at 280 DPI: 89 provisionally support lexical wording, 210 are uncertain, 9 are non-narrative OCR artefacts and 2 are edition boundaries. Zero are fully proofread. The distinction between visual triage, exact character-level adjudication and source certification remains mandatory.

| Coordinates | Observation |
|---|---|
| 67:7 | Ornament, not prose. |
| 68:0–2 | Printed page number/header and scan speckling; not separate body lines. |
| 69:39 | Damaged/annotated narrative line, uncertain segmentation/words. |
| 70:0; 73:0 | Running headers, not narrative. |
| 71:43; 72:13; 73:44 | Isolated marginal/bottom marks misrecognized as rows. |
| 72:1 | High-confidence fragment boxed over adjacent body text; unresolved re-segmentation required. |
| 73:1 | Degraded upper-margin/first-text overlap; unresolved, not automatically discarded. |
| 73:14 | High-confidence Latin intrusion from handwritten margin; printed body still needs character review. |
| 73:26–27 | Two printed stanza rows; unresolved exact OCR reading. |

The original annotations and raw OCR are retained untouched. No new text, OCR prose or scan image is distributed in this review. The underlying anonymous premodern Sinhala narrative in a 1928 printing is distinct from the modern scan, OCR, and catalogue rights. The scan contains a modern author/scanner metadata field; verify reuse permissions or use external links before publishing additional facsimiles or derived text. Do not copy modern USJ edition content. The 1895 Chalmers translation is a public-domain historical witness, and the Bilara Pāli file is CC0; their exact source scope is established independently.

## Verified strengthening of existing commentary appearances
The three preexisting JA1 graph actors previously carried story-level receipts. Their existing roles are now precisely attributable to Chalmers story 1, paragraph 29 (first merchant discarding water), paragraph 32 (second merchant checking wind/cloud/lightning/thunder and retaining water), paragraph 31 (group report of the deceptive claim). Exact paragraph SHA-256 values are in the review registry and candidate story records. No new actor, story, cross-life identity assertion, or canonical prose claim. This is a candidate pending integration and live verification; no source-complete promotion is asserted.

## Remaining full-reader gate
1. The exact OCR witness was recovered and full visual triage recorded. Independently adjudicate all printed lines, including missing and merged rows, preserve original OCR separately from final reading, and retain all doubtful flags.
2. Preserve the Sinhala-specific prologue and edition-specific explanations; establish independently sourced scene boundaries. Confirm reusable edition/facsimile provenance and rights.
3. Add a per-story reader manifest only with honest status and independent source and browser checks. Existing JA1 remains summary-only. Keep the ongoing 30-story quality gate and the separate UI stage schedule as directed.
