# Apaṇṇaka Jātaka (JA1) complete English / modern Sinhala draft reader

**Verified on main and both public hosts (Site v62).** All 37
paragraphs of the 1895 Chalmers public-domain commentary edition are included,
with a separate new, independently AI-reviewed Sinhala translation draft keyed
to each exact English paragraph SHA-256. A first independent AI editorial review corrected fidelity issues; a second independent review checked all 37 final revised paragraphs and source hashes, with no material narrative, numerical, role or doctrinal mismatch found. Neither review certifies the historical Sinhala transcription. The English source fingerprint is
`f61cc9543b86e1f284618060f205c8c374941c3cd6b570e5124520f353f8b936`.
The archive's printed markers, omissions and abbreviated citations are kept as
published; nothing is reconstructed from a different witness. The canonical
Pāli selected stanza remains a separate source layer, not a back-translation.

The 1928 Sinhala title-to-end scope (PDF 67:6–74:13, next heading 74:14) is
link-only. The original collection prologue at PDF 67:8–68:27 has no English
archive counterpart; the new modern Sinhala draft does not purport to translate
that prologue. The ledger remains exactly 310 source rows: 89 provisional,
210 uncertain narrative, 9 nontext, 2 story boundaries, 0 certified.
No historic OCR row or scanned page is bundled for JA1. Human specialist review
is still required. The benchmark's 4,140-row/2,180 uncertain baseline is unchanged.

The new reader reuses the same lazy manifest-driven modern adapter as JA3.
Existing mural and 1912 public-domain editorial illustration pins are reused;
these are illustrations, not historical evidence. `web/data/books/ja1.json`
is fetched only when opened; `books/ja1.json` is generated as a byte-exact
legacy alias. Source graph, commentary identities, existing art and source
receipts stay unchanged. The source panel displays boundary counts distinctly
from nontext. The complete English/Sinhala reading test reassembles every
paragraph from actual physical pages and preserves the old source gates.

After verified release: 3 complete English readers (JA1, JA3, JA28), 2 modern
Sinhala drafts (JA1, JA3), one provisional historic Sinhala reader (JA28),
27 indexed summary-only stories. Zero certified complete books; the 84 strict
crosswalk candidates remain staged and 520 catalogue slots remain queued.

## Verified JA1 complete-reader release — 2026-12-24T14:25:45.679118+00:00 (Site v62)

[PR #42](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/42) · [Main CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51602788234) · [Pages CI](https://github.com/DhammaAtlas/jataka-knowledge-graph/actions/runs/51602788308) · [Sinhala reading](https://jataka-cosmos.laceypigeon64.chatgpt.site/?story=ja1&lang=si#reader) · [Pages](https://dhammaatlas.github.io/jataka-knowledge-graph/?story=ja1&lang=si#reader). Code `2da30fdfa7dc93f6702213c3a841b970a5d52eae` / tree `96a183b61a929aac56238fe846df41221b854523`. Site source `29165c1cf424c8d7b6bc7bd0e1a2c67e38d723e7`; deployment `appgdep_6b2d2ad9a9a48191aeb50782487fe4a1`.

- Two independent AI editorial reviews: 37 complete 1895 public-domain archive paragraphs, 37 modern Sinhala draft paragraphs, all exact source fingerprints; 4 selected canonical Pāli lines. Historic source link-only, 310 reviewed rows, 89 provisional, 210 uncertain, 9 nontext, 2 boundaries, zero certified. No prologue invention, no altered OCR flags; existing art and graph receipts unchanged.
- Local 155/155 Node checks (fresh JA12 witness) and 5/5 OCR benchmark tests; exact source verification and build; final feature and PR plus main/native and Pages checks green. Actual native 8/8 JA1 reader cases, exact SI/EN text on 1440/390 day/night, no overflow, min contrast 13.429, no JS errors. Lazy loader cold0/summary0/language0, selected JA1/JA3/JA28 one request each, retry 2, identical canonical aliases. Existing full reader art-source note retained.
- Static 85 files / 9,329,436 bytes, 172 public route responses accounted (Pages 86 exact; Site 84 exact, 2 recognized host HTML suffix; 1 index alias). Both actual public JA1 language modes verified. Startup stories.json and JA3/JA28 bytes unchanged. Report `e67614c3af7b28ea2940241077f554b3d507add78a469d9eb49d57f59dfaee99`; inventory `2469c68d3471503130467d1ac63b3a31b4bec8c75adc100370adbb8fba04ad7c`.
- Coverage: 30 indexed / 550, 520 awaiting crosswalk/ingestion, 30/30 illustrated; 3 complete English readers, 2 modern Sinhala drafts, 1 source-complete provisional historic Sinhala reader, 27 summary-only readers, zero fully certified. 84 staged title-match candidates unpromoted. Next existing summary-only story eligible by source review, not bulk candidate promotion.
