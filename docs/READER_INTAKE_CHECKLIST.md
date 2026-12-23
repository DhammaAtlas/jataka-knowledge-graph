# Puskola reader readiness checklist

The same physical-book component is used for the source-complete provisional narrative and the source-linked summary reader. New releases must meet all applicable gates on the **first** publication, not rely on later UI retrofit.

1. **Source and identity:** pin the independent Sinhala catalogue and exact Pāli locator; preserve the verified English commentary paragraph receipt and source SHA-256 where available. Never silently promote a summary or uncertain OCR to a complete verified edition.
2. **Coverage:** retain the explicit status (summary-only, provisional source-complete, or independently proofread). Record exact source paragraph/line ranges, complete witness coverage, and unresolved OCR; attach the existing source/Verify 1 Line UI.
3. **Illustration:** provide original/licensed/public-domain story-specific scene artwork with an asset path, attribution/licence and localized caption clearly distinguishing illustration from source evidence. AI artwork must be captioned as generated. Reusing art from an unrelated story is not allowed. If appropriate art is missing, the shared reader shows a clearly marked neutral decorative plate, and the story remains illustration-incomplete rather than pretending a scene exists.
4. **Shared reader:** test the canonical cover number/title, desktop paired illustrated spreads, mobile portrait art + text, bilingual labels, measured exact-text reassembly, no clipping/inner page scrolling, keyboard/corner/touch navigation, reduced motion, source drawer, bookmark and Day/Night contrast.
5. **Release:** run exact pinned source verifier, unit tests, static build and native Chromium tests at 1440px/390px, Day/Night and Sinhala/English. Merge only after CI, compare both published hosts against the exact manifest and update the run/review logs.

## Current illustration and reader readiness baseline (Run 2 verified release)

| Metric | Current |
|---|---:|
| Indexed story identities / catalogue slots | 30 / 550 |
| Source-complete provisional readers / summary-only | 1 / 29 |
| Certified complete books | 0 |
| Stories with story-specific existing scene artwork | 1 / 30 (JA28) |
| Existing scene-art assets | 4 (6 JA28 scenes; reused only within JA28) |
| Summary-only stories needing scene-art review | 29 |
| Unresolved JA28 OCR readings | 4 |

This counts only actual local story artwork, not a decorative title page, cover, facsimile, catalogue title or generated placeholder. New image metadata should be validated in the story/reader intake manifest before incorporation; no historical imagery claim is implied.

**Current readiness, Site v45:** story-specific illustration 7/30 (JA1, JA3–7, JA28), 23 gaps; 29 summary-only and one provisional full reader still unchanged. Six new original editorial images and two archival alternatives passed independent source-link, registry, contrast/layout, native 24-case illustration and live gates. Subsequent artwork is not full-book source certification.

**Current readiness, Site v46:** story-specific illustration 9/30 (JA1, JA3–9, JA28), 21 gaps, 29 summary-only and one provisional full reader unchanged. Native 32-case illustration and live 55/55 gates passed; artwork is not source certification.

**Current readiness Site v47:** JA28 Scholar Desk works with four unchanged uncertainties and pinned crop references; 9/30 story artwork, 21 live gaps,29 summary-only. No source certification claimed.

**Current scope v48:** 11/30 source-grounded illustrations live, 19 gaps. No new full reader or OCR certification; existing four JA28 flags unchanged.

**Current scope v59:** 30/30 indexed stories now have source-grounded editorial illustrations, including JA12 USJ016. 520 catalogue entries remain queued. No new full reader or OCR certification; existing four JA28 flags unchanged.
