# JA4 — Cūḷaseṭṭhi complete-reader candidate

**Candidate, not a verified live release yet.** Keep the source review, existing character receipts, existing illustration, and OCR flags independent from the modern translation.

- Chalmers, 1895 (vol. I, English 15–20; archive Pāli markers 114–123): all 47 archived paragraphs, fingerprint `211bfc08559e8ee3f9fa0e6f010ae58d09ad14a4ca2d9a3433a3be4aeb48c110`. [Complete English witness](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja4.html).
- All 47 modern Sinhala draft paragraphs have exact English paragraph hashes and an independent AI fidelity review after amendments. This is neither historical Sinhala transcription nor specialist certification. Final dataset and review are separate from the 1928 witness. The Pāli verse remains the exact four-line [canonical stanza](https://suttacentral.net/ja4/pli/ms).
- [1928 Sinhala print](https://tipitaka.lk/library/1878), PDF 79:32–87:10, next heading 87:12: immutable review ledger of 314 rows (93 provisional, 209 uncertain, 10 non-text, 2 boundaries, zero certified). Link-only. No historical OCR or facsimile republished, no inferred alignment to English.
- Existing mural depicts the flower gatherer episode in paragraph 41; artwork is clearly labelled AI editorial illustration, not historical evidence. No graph edge, source receipt or story identity is changed. The traditional commentary describes past lives; it is not independent historical proof.
- One canonical lazy payload, `web/data/books/ja4.json`, 87,167 bytes, SHA-256 `a6ce57a65c32fceca6bf528b0d37011d98fdbbde61b260ec7500094a36dd256d`; the legacy static alias is byte-identical. Current `stories.json` remains unchanged. New reader policy reuses the shared adapter, including source receipt and artwork disclosure; future modern readers are picked up by the native CI loop automatically.

Release only after main/PR/source/native checks and both exact public deployment verifications. The current live release remains v62 (three complete English readers, two modern Sinhala drafts, 27 summary-only). [Run history](RUN_HISTORY.md) records the actual release logs.
