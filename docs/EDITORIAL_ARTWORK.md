# Editorial artwork: verified source linkage, not historical evidence

The independent illustration registry is scoped to individual indexed stories and
their exact commentary paragraphs. Art cannot make a story a full-text reader,
certify a Sinhala transcription, modify an OCR review flag, or add historical or
doctrinal claims. All 30 indexed stories and JA28's four unresolved OCR readings
remain unchanged.

| Story | Original open-page artwork | Archive paragraph witness |
|---|---|---|
| JA1 | Wise caravan leader safeguards water | 30–32 |
| JA3 | Honest trader and golden bowl | 9–10 |
| JA4 | Young trader serves flower gatherers | 41 |
| JA5 | Rice valuation in court; symbolic rice/horse border | 11 |
| JA6 | Pool guardian releases both brothers | 19–20 |
| JA7 | King accepts his son, safe concluding scene | 9, 13 |
| JA8 | King remembers his teacher beneath a white canopy; abridged account | 2 |
| JA9 | King contemplates first grey hair in his palm | 5 |
| JA28 | Existing illustrated care scene / full reader scenes | Existing pinned scenes |

The eight new 960×640 WebPs total 1,284,748 bytes, and the two archival
storybook alternatives (JA1 and JA3) add 22,708 bytes. No artwork is
reused for another story. The registry carries source URLs, archive
SHA-256 and exact paragraph SHA-256, asset SHA-256, dimensions and byte
length, original-image metadata, bilingual story title, accessible alt
text, caption, credit and disclaimer. Generated imagery is always labelled
AI-generated editorial art; archive artwork retains illustrator, edition
and public-domain attribution. No modern Sinhala scans are redistributed.

Absent full-book preparation packs cannot weaken the source gate. Existing
paragraph-pinned character receipts are accepted only for an absent pack,
with one exact anchor per image paragraph, and the remote source verifier
checks those character receipts against their pinned commentary. Where a
full pack exists, its complete archive fingerprint and paragraph bytes are
verified. Altered source, duplicate image, invalid dimensions, missing
anchor or cross-story attribution fails the build.

The open living book and summary-only readers share the registry. Closed
hardcovers stay ornament-only and the user turns the actual page. Image
captions distinguish story art from history; compact expandable provenance
provides the scene description, credit, disclaimer and exact commentary
paragraph link. JA28's existing full-reader page/scene artwork is unchanged.
Uncovered stories display the explicitly non-narrative decorative plate,
never a different story's image. All 29 summary-only stories remain so.

Verified live Site v45 and GitHub Pages have 7/30 story-specific art, 23 gaps, and passed 108 tests, 24 native illustration cases and 53/53 URLs each. The next JA8/JA9 artwork is a separate unverified candidate, not a live claim.

Candidate registry coverage: 9 of 30 indexed stories, with 21 original-art
gaps still to fill; both public sites must be checked before claiming these
new assets are released. Eight generated artworks and the archival alternatives
are kept as an independent editorial layer for future expansion, not source
ingestion.

Validation: `npm test`, `npm run build` (which audits all 14 artwork
entries), exact source verifier, and `scripts/illustration-smoke.mjs` via
native Chromium for desktop/mobile and English/Sinhala. The smoke requires
real StPageFlip rendering, actual cover/page turns, matching story images,
closed-cover ornament, exact bilingual alt/credit/source note, unchanged
summary status, and decorative fallback for uncovered JA10. Existing tests
are retained. No production claim is made until the complete CI and live
release checks pass.
