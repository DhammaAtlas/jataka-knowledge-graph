# Apaṇṇaka Jātaka (JA1) complete English / modern Sinhala draft reader

**Release candidate until exact CI and both live deployment checks pass.** All 37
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
will be fetched only when opened; `books/ja1.json` is generated as a byte-exact
legacy alias. Source graph, commentary identities, existing art and source
receipts stay unchanged. The source panel displays boundary counts distinctly
from nontext. The complete English/Sinhala reading test reassembles every
paragraph from actual physical pages and preserves the old source gates.

After verified release: 3 complete English readers (JA1, JA3, JA28), 2 modern
Sinhala drafts (JA1, JA3), one provisional historic Sinhala reader (JA28),
27 indexed summary-only stories. Zero certified complete books; the 84 strict
crosswalk candidates remain staged and 520 catalogue slots remain queued.
