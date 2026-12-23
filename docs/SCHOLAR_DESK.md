# Jātaka Cosmos · Scholar Desk

**Verified live implementation: JA28 only (Site v47 and GitHub Pages, PR #19).** This optional research table complements, rather than replaces, the existing Puskola page-turning book. It is not a new story, a certified transcription or a deployment record. Exact release and acceptance status belongs in the run and UI/UX review logs only after verification.

- Enter from the existing JA28 full-text provisional reader via **Scholar desk**. The reader is preserved behind it, including page position, bookmark and original Verify 1 Line modal. JA1 and other summary-only books do not receive the desk.
- Left: the exact already-published 1928 280-DPI facsimile image with accessible fit/2×/3×/4× zoom and lexical line locator. Image panning stays inside the pane. Source image SHA and original PDF SHA, URL and printed/PDF pages are shown.
- Centre: separate canonical Pāli stanza (six exact segments), provisional complete Sinhala scene reading with exact bounded OCR rows, and independent historical English commentary paragraphs. All six scenes cover 75 Sinhala rows and all eight English paragraphs; no invented line-level bilingual mapping. The edition difference note stays separate.
- Right: the selected existing uncertain line, immutable original OCR, current provisional reading, exact visually located line strip, optional editable proposed Sinhala and note. The existing structured receipt/URL generator creates a GitHub Issue draft only when the user opens the link. No automatic submission, flag clearance, tracking, backend or source update. Unsaved proposal text stays in memory, not local storage.
- The selected scene and proof row can be shared using `?story=ja28&desk=scholar&deskScene=frame&proof=137:21#reader`. Language toggles preserve that scope. Closing returns to the normal reader and preserves its page state.

## Visual locator evidence

The full pinned facsimile is unmodified. Each strip was inspected against the already published image and the neighbouring printed lines; coordinates below are in original image pixels and only used when its receipt SHA-256 matches. Skew/adjacent ink at a strip edge may remain. These are not OCR substitutions or character-level certifications.

| PDF line | Source image dimensions | Rectangle (x,y,width,height) |
|---|---:|---|
| 137:21 | 1490 × 1296 | 35,404,1395,41 |
| 137:23 | 1490 × 1296 | 35,492,1395,39 |
| 137:37 | 1490 × 1296 | 35,1145,1395,43 |
| 138:13 | 1550 × 2260 | 15,779,1405,51 |

No additional facsimile file is published. The strip is a clipped SVG viewBox over the original file; the source itself never changes. A digest mismatch disables the band geometry and shows the original image only.

## Acceptance gates

The four unit tests assert exact source proof rows and image hashes, fail-closed crop pin validation, full bounded scene coverage, and draft-only structured corrections. The native Chromium smoke exercises desktop 1440px and mobile 390px in English/Sinhala and day/night; validates line synchronisation, zoom clipping, exact receipt and proposal metadata, minimum WCAG AA contrast, no horizontal page overflow, language persistence, and return to the physical reader. Existing source verifier, tests, reader and Cosmos smoke suites remain unchanged. All exact feature, PR, main, Pages and both live host checks passed; 113 unit tests, eight native Scholar cases, four pinned crop strips, 57/57 URLs per host. See the release log.
