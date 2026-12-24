# JA28 Sinhala OCR preparation benchmark — 24 December 2026

**Source-grounded engineering benchmark; not reader certification.** This reproducibility report and its companion scripts contain no new source text, facsimile, raw OCR output or model. Existing JA28 flags (four unresolved) and the independent catalogue audit are unchanged. The experiment did not alter reader data or Site content.

## 1. Exact source/model and physical line alignment

- JA28 source reference `web/data/books/ja28.json` (legacy path `web/books/ja28.json`) SHA-256 `b4194e09436b83c6aed1cd4a4bb5d20320f57bf7af865c0c1f6181ec71b08c36`.
- Existing 1928 PDF SHA `cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390`. All three existing 280-DPI WebP facsimile SHA-256 pins matched. These are the actual pinned crops, not a new scan.
- Used horizontal projection valleys to create row boxes, visually inspected red-line overlays of **all three pages**, and independently cross-checked physical row counts and anchor coordinates. 137:20–39 (20 rows), 138:0–41 (42 rows), 139:0–12 (13 rows). Decorative title, running headings/page numbers excluded. The four known Scholar Desk holdout crop coordinates overlap their aligned row boxes ≥90%; the final script enforces this. No OCR textual similarity was used to align physical rows. Some worn or tightly packed ascender/descender boundary ink remains a limitation.
- 75 bounded physical rows, 71 visually compared reference readings (not certified), 4 held out exactly `137:21`, `137:23`, `137:37`, `138:13`. No uncertain row is scored.
- Official Tesseract [tessdata_best Sinhala model](https://github.com/tesseract-ocr/tessdata_best/blob/e2aad9b983032bb1beff9133104a67cdbb87ca4d/sin.traineddata) from commit `e2aad9b983032bb1beff9133104a67cdbb87ca4d`, SHA `1d95b36e935c8c12cc890684fad15bd3ad8d904c3a6ffa2fccb81658eabd8454` (8,282,713 bytes), Tesseract 5.5.0. Model binary not embedded. Pillow13.0.0, NumPy2.3.5, SciPy1.17.0. No API costs. Same `-l sin --oem 1 --psm 7 --dpi 280`, OMP_THREAD_LIMIT=1 for all four aligned image-prep variants.

## 2. Paired experiment — all 71 reference rows, 284 actual OCR runs

Unicode NFC, collapse Unicode whitespace to one ASCII space and trim. No spelling, punctuation, character or case substitutions. CER is exact Levenshtein edit distance of Unicode codepoints (including normalized internal spaces) divided by reference codepoints. WER uses exact whitespace-separated tokens. Insertions can make WER exceed 100%. Existing editorial comparisons may differ slightly from original printed glyph spelling. These are conditional metrics against these visually compared references, not a certified character-transcription ground truth.

Each variant: **71 rows, 4,238 reference codepoints, 660 reference words**, zero empty OCR outputs. Actual recognized text stays private.

| Prep variant | Character edits / CER | Word edits / WER | Char/word regression rows vs raw | High-confidence mismatches | New high-confidence mismatches |
|---|---:|---:|---:|---:|---:|
| Raw aligned grayscale line + white padding | 1,278 / 30.1557% | 595 / 90.1515% | 0 / 0 | 1 | 0 |
| 1% autocontrast | 1,276 / 30.1085% | 596 / 90.3030% | 6 / 3 | 1 | 0 |
| Local adaptive threshold | 1,367 / 32.2558% | 627 / 95.0000% | 42 / 29 | 1 | 1 |
| Conservative physical row geometry | 1,275 / 30.0849% | 598 / 90.6061% | 1 / 2 | 1 | 0 |

Geometry used image-only strip projections, small bounded transformations (≤8 px), residual/fit evidence. 5 deskewed rows, 66 unchanged, zero rows met gentle curvature/dewarp criteria. It would be misleading to force dewarp where curvature is not supported. Adaptive threshold produced a newly high-confidence mismatch on row138:34; raw/contrast/geometry flagged row138:12. High confidence diagnostic = mean recognized-word confidence ≥85 and any reference codepoint mismatch; it is not a calibrated probability or verification. Aggregate total alone can mask a new wrong-but-high-confidence row.

**Decision: none of the image-prep variants passes the conservative acceptance criterion of simultaneous CER and WER improvement without new high-confidence mismatches.** Keep raw aligned grayscale as benchmark control and investigate segmentation/model improvements separately. No OCR confidence flag or reader status changed.

## 3. Separate block-vs-line segmentation experiment

Intentional PSM6 raw *narrative-page crop* versus PSM7 visually aligned line crops; model, OEM, DPI and source unchanged. PSM is purposefully different for this separate experiment, not mixed into the above image-prep comparison. Output line groups assigned by dominant physical y intersection, not textual similarity. PSM6 detected line groups 17/42/13; 69 of71 eligible reference rows assigned unambiguously, missing 137:38 and137:39, 0 split/ambiguous/unmapped groups. Four holdout rows remain excluded regardless of detection.

Matched 69-row denominator **4,111 characters and 637 words**:

| Segmentation mode | Character edits / CER | Word edits / WER |
|---|---:|---:|
| PSM6 raw page, detected reference rows only | 2,639 / 64.1936% | 960 / 150.7064% |
| PSM7 raw aligned line, exact same 69 references | 1,249 / 30.3819% | 578 / 90.7378% |

PSM6 has incomplete coverage, so do not present its matched-subset CER/WER as full 71-row performance. This suggests line segmentation helps on this particular facsimile, but these are manually established physical rows and not an automated proofread solution for other stories or the whole catalogue.

## 4. Reproduce / safety gates

```sh
# Requires Python, Tesseract 5.5.0, and the already-pinned official Sinhala model.
python -m pip install -r scripts/requirements-ocr-benchmark.txt
# Run from repository root, with the provided script and quote-free alignment JSON.
python scripts/benchmark_ocr_prep.py --repo . --tessdata /path/to/pinned/model-dir --output benchmark-raw.json --workers 4
python scripts/benchmark_ocr_prep.py --repo . --tessdata /path/to/pinned/model-dir --output segmentation.json --segmentation-only --workers 2
python scripts/benchmark_ocr_prep.py --repo . --tessdata /path/to/pinned/model-dir --output binding.json --validate-only
PYTHONPATH=scripts python -m unittest discover -s scripts -p 'test_benchmark_ocr_prep.py' -v
```

The separate OCR benchmark unit-test workflow runs only synthetic tests without downloading a model or historical source. The final script fails closed on wrong model, exact JA28 book revision, source PDF/facsimile digest, row inventory/holdout flags, source geometry and Scholar Desk holdout-anchor contradiction. Hardcoded book SHA is deliberate: new independently reviewed source revision requires explicit review/repin, not silent benchmark drift. Source/OCR strings are not exported. Output contains only per-row metrics, confidence diagnostics, source/geometry hashes and aggregate denominators. OCR timeouts/errors fail rather than substituting invented text. Output may include partial checkpoint rows with `complete=false`; do not treat them as complete.

Initial PSM7 score run and repeat score run used exact same algorithm and settings (repeat refactored TSV parsing and added a separate page-segmentation mode). **All 284 non-timing row records were byte-equivalent as parsed JSON on repeat (0 differences).** Final additional validation-only pin/anchor safeguards passed without changing scoring. The two actually executed scoring scripts, final strengthened script, results, tests and exact comparison proof were retained for independent audit. 5/5 unit tests passed. Timing is environment-dependent and not an optimization target.

## 5. Scope limits / next steps

This benchmark does not certify any visually compared lines, perform historical Sinhala OCR corrections, or determine 550-book OCR accuracy. Do not extrapolate to the distinct 29-summary-story review baseline (2,180 uncertain/pending narrative positions out of 4,140 narrative positions, 52.66%). That is a review-status metric, not CER/WER. JA28's 75 source rows and four unresolved flags remain separate. Actual production Sinhala correction still requires independent human source review and an unchanged provenance/rights gate.

No raw text, facsimile or generated reading is added by this benchmark. No production OCR transformation, flag change, or reader deployment is needed.

## Per-story loader path compatibility
The new canonical tracked path is `web/data/books/ja28.json`; older checkouts use `web/books/ja28.json`. The same exact SHA is required on every present copy; if both paths exist and differ, fail closed. The binding-only check against the per-story loader does not rerun or alter the scored OCR algorithm. No accuracy or review-status change is inferred.
