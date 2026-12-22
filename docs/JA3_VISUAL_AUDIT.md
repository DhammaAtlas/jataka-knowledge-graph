# JA3 Serivāṇija — provisional visual source audit

**Status:** all 97 prepared OCR rows have been visually inspected, but the
original-language transcription is **not certified and not reader-ready**.
No new story, full reader, illustration, source text, graph edge, or historical
identification has been published by this audit.

## Exact edition and coverage

The source preparation was independently rerun from fresh downloads of the
existing pinned witnesses. The resulting prepared record was byte-identical
to `packs/full-book-preparation/ja3.json` (SHA-256
`a4897fc53f943e30402a19991df56ba2c6048324329c7bdcf3bcbf1873e1fa6a`).

| Witness | Exact result |
|---|---|
| [1928 Sinhala printing](https://tipitaka.lk/library/1878) | 914 image pages; PDF SHA-256 `cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390` |
| Page-indexed OCR witness | SHA-256 `7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d`; every 914-page index and sequential line ID checked by the preparation script |
| [1895 Chalmers English commentary, JA3](https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja3.html) | 15 existing bounded paragraphs; exact normalized whole-story SHA-256 `458ec4cf27e546b6f8d487317609d2c349c1959f92ba809d93ab0a6e957416ac` |
| [Pinned canonical Pāli source](https://suttacentral.net/ja3/pli/ms) | 4 exact verse segments and 5 nonverse keys; raw SHA-256 `01bff71ace82cf3feb8326f8fdb502653369cc1f9d0e255e93280f75ca826990` |

The title, narrative, and final identification occupy PDF pages 77–79,
OCR lines **77:16 through 79:30** (zero-based OCR line index). The next story
title is at 79:32 and is excluded.

## Visual procedure

1. Render the exact PDF pages at 280 DPI in a temporary folder, retaining source
   PDF and computed SHA-256 for the three PNGs. Render size 1680 × 2744 pixels.
2. Read the exact OCR dimensions (1837 × 3000 pixels per page), scale the
   y-coordinates, clamp negative/marginal positions and add 4 pixels above
   and below. Inspect each full-width numbered row crop and surrounding page
   context; never assume the OCR box itself proves a line of print.
3. Record the actual OCR-text hash, original bounding box, reviewed pixel
   bounds, status, and row-specific uncertainty note in
   `packs/full-book-preparation/ja3-visual-audit.json`.
4. Treat the visual result as provisional. Old Sinhala conjuncts and spelling
   require independent skilled confirmation before exact Unicode publication.
   A visible word supports a reading but does not certify modernized spelling,
   punctuation, or an indistinct consonant.

## Findings

| Classification | Rows | Interpretation |
|---|---:|---|
| Visually supported, provisional | 25 | Visible wording and row boundary follow the OCR in substance; exact transcription/encoding is not certified. |
| Uncertain | 70 | Damage, apparent misrecognition, ambiguity, or historical-glyph uncertainty; no automatic replacement or promotion. |
| Nontext | 2 | 77:17 is title ornament; 78:42 is marginal ink. Both are retained as source rows and are not narrative text. |
| Total visually inspected | 97 | 95 apparent text rows and two nontext rows. |
| Certified transcription | 0 | No specialist acceptance or finished full-text reader claimed. |

Notably the existing two low-confidence OCR records are the two nontext
regions. The 70 uncertain prose/title rows are **all higher-confidence** OCR.
Page 79 has particularly dark overprinting at the left edge and recurring
misrecognized historical characters. For example the opening title machine
reading at 77:16 appears to miss a vowel mark; the machine's reading of the
monk/attainment wording at 79:27 appears to contain a wrong consonant.
These are correction *leads*, not accepted emendations.

## Remaining gates

- Review the 70 unresolved text rows against the original scan, ideally using
  a second exact old-print witness or an independent Sinhala specialist.
- Independently validate the 25 provisionally supported rows and encoding.
  Keep every original OCR row, including ornaments, and do not substitute a
  modern retelling.
- Confirm facsimile reuse rights independently before redistribution. The
  historical text witness and its scan are not treated as interchangeable
  grants of permission.
- Only after those gates establish complete English/Sinhala scene ranges from
  their independent sources, verify every claimed relation and reading receipt,
  and run the full reader release checks. Existing JA3 public summary remains
  unchanged.

The audit contains no new full-text transcription or scan images. Original
witnesses are referenced by exact source and hash; no signed download tokens
are saved or published.
