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
| JA10 | Ascetic rests on mat; teacher explains happiness to visiting king | 8, 10, 11 |
| JA11 | Lakkhaṇa guides herd safely through forest by night | 10 |
| JA13 | Doe warns mountain stag at forest edge near village | 3–4 |
| JA14 | Wind-deer released and returns toward the forest | 13, 15 |
| JA15 | Mother asks the teacher to instruct her young deer | 4 |
| JA16 | Young deer returns safely to his mother | 11, 15 |
| JA17 | Hermit reconciles the lion and tiger | 5, 7 |
| JA18 | Students question a laughing and crying goat by the river | 4 |
| JA19 | Banyan spirit answers the village headman | 4 |
| JA20 | Monkey king examines tracks at a lake | 4, 7 |
| JA21 | Watchful antelope notices danger | 3 |
| JA22 | Dog asks the king for justice | 6, 13 |
| JA23 | King accepts a pledge and releases captured kings on the horse’s counsel | 6, 7 |
| JA24 | Charioteer harnesses two horse brothers | 3 |
| JA25 | Horse is led to another ford | 17, 18 |
| JA26 | Gentle company for the elephant | 5, 8 |
| JA27 | Elephant waits for reunited dog friend to eat first | 5, 8 |
| JA28 | Existing illustrated care scene / full reader scenes | Existing pinned scenes |
| JA316 | Hare observes the moon and recognizes the approaching observance day | 3 |
| JA407 | King cares for the monkey leader after his protective act | 2 |
| JA547 | Yakkhas compassionately shorten the journey for the children; symbolic portrayal | 302 |

The twenty-eight released 960×640 original WebPs for summary stories total
4,472,532 bytes, including the latest JA407/JA547 originals (299,168 bytes);
the two archival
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

Verified live Site v45 and GitHub Pages have 7/30 story-specific art, 23 gaps, and passed 108 tests, 24 native illustration cases and 53/53 URLs each. JA8/JA9 were separately tested and released on Site v46.

Verified live registry coverage after v46: 9 of 30 indexed stories, with 21
original-art gaps still to fill. Both sites were verified at 55/55 URLs.
Site v47 separately delivered the JA28 Scholar Desk, retaining all nine
artwork stories, source data, and four uncertainty flags; 113 unit tests,
eight responsive native Scholar Desk cases plus the six prior smoke suites,
and both hosts 57/57 URLs verified. JA10/JA11 subsequently reached verified v48
with 11/30 story-specific artwork coverage and 19 live gaps.
Generated artworks and archival alternatives remain an independent editorial
layer, not source ingestion.

Candidate validation: `npm test`, `npm run build` (eighteen artwork
entries), exact source verifier, and `scripts/illustration-smoke.mjs` via
native Chromium for desktop/mobile and English/Sinhala. The smoke requires
real StPageFlip rendering, actual cover/page turns, matching story images,
closed-cover ornament, exact bilingual alt/credit/source note, unchanged
summary status, and decorative fallback for a genuinely uncovered story:
JA12 is verified Sinhala catalogue slot 016, not canonical index 012.
The native test reads this crosswalk instead of assuming the number.
All existing tests are retained. Complete feature, PR, main, Pages and
live gates passed for v46 (109 tests, 32 native illustration cases,
55/55 URLs on both hosts). The verified v48 release expanded the illustration matrix
to 40 native cases plus the verified decorative fallback while retaining
the separate eight-case Scholar Desk suite.


**Verified v48 release:** 11/30 story-specific artwork, 19 live gaps. 115 tests, 40 native art cases and all eight Scholar cases, both hosts59/59 verified.

**Verified v49 JA13/JA14 release:** 13/30 artwork stories and 17 gaps,
JA12 remains deliberately uncovered in production; a separate exact
character-receipt candidate must pass its independent release gate. The released matrix includes 48 native art cases plus the explicitly
verified JA12 Sinhala catalogue 016 fallback and all eight Scholar Desk
cases. Exact feature/PR/main CI and both deployments passed. The exact legacy JA14 receipt is the sole missing-count
exception: the existing `sc2016-ja14-content-v1` archive normalizer
checks title, edition, page markers and exactly 16 paragraphs; the art
scope requires JA14, the exact URL and pin URL, confirmed fingerprint and
SHA-256. An absent count can resolve to 16 only for that receipt. A
different story, URL, pin URL, fingerprint, digest, or explicit count
other than 16 fails closed; the source verifier and exact paragraph
character anchor checks remain unchanged. No source or OCR flag edits.


**Verified v49 release:** 13/30 story-specific artwork, 17 live gaps. 117 tests, 48 native art cases and all eight Scholar cases, both hosts61/61 verified.

**Verified v50 JA15/JA16 release:** 15/30 story-specific artwork, 15
remaining gaps. Both new 960×640 editorial WebPs total 340,728 bytes.
Prior 13 story records are unchanged. JA15 uses exact paragraph 4; JA16
uses paragraphs 11 and 15. The full registry audits 20 entries, and the
responsive bilingual native art matrix passed 56 cases plus JA12 Sinhala
catalogue 016 fallback. All eight Scholar Desk cases and 118 unit tests
passed, exact feature/PR/main/Pages CI green; both hosts 63/63 URLs verified.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v51 JA17/JA18 release:** 17/30 story-specific artwork, 13
remaining gaps. Both new 960×640 editorial WebPs total 307,742 bytes.
Prior 15 story records are unchanged. JA17 uses exact paragraphs 5 and 7;
JA18 uses paragraph 4. The registry audits 22 entries, and the responsive
bilingual native art matrix passed 64 cases plus JA12 Sinhala catalogue
016 fallback. All eight Scholar Desk cases and 119 unit tests passed,
exact feature/PR/main/Pages CI green; both hosts 65/65 URLs verified.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v52 JA19/JA20 release:** 19/30 story-specific artwork, 11
remaining gaps. Both new 960×640 editorial WebPs total 326,638 bytes.
Prior 17 story records are unchanged. JA19 uses exact paragraph 4;
JA20 uses paragraphs 4 and 7. The registry audits 24 entries, and the responsive
bilingual native art matrix passed 72 cases plus JA12 Sinhala catalogue
016 fallback. All eight Scholar Desk cases and 120 unit tests passed,
exact feature/PR/main/Pages CI green; both hosts 67/67 URLs verified.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v53 JA21/JA22 release:** 21/30 story-specific artwork, nine
remaining gaps. Both new 960×640 editorial WebPs total 338,628 bytes.
Prior 19 story records are unchanged. JA21 uses exact paragraph 3;
JA22 uses paragraphs 6 and 13. The registry audits 26 entries, and the responsive
bilingual native art matrix passed 80 cases plus JA12 Sinhala catalogue
016 fallback. All eight Scholar Desk cases and 121 unit tests passed,
exact feature/PR/main/Pages CI green; both hosts 69/69 URLs verified.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v54 JA23/JA24 release:** 23/30 story-specific artwork, seven
remaining gaps. Both new 960×640 editorial WebPs total 327,946 bytes.
Prior 21 story records are unchanged. JA23 uses exact paragraphs 6 and 7;
JA24 uses paragraph 3. The registry audits 28 entries, and the responsive
bilingual native art matrix passed 88 cases plus JA12 Sinhala catalogue
016 fallback. All eight Scholar Desk cases and 122 unit tests passed,
exact feature/PR/main/Pages CI green; both hosts 71/71 URLs verified.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v55 JA25/JA26 release:** 25/30 story-specific artwork, five
remaining gaps. Both new 960×640 editorial WebPs total 351,198 bytes.
Prior 23 story records are unchanged. JA25 uses exact paragraphs 17 and 18;
JA26 uses paragraphs 5 and 8. The registry audits 30 entries, and the responsive
bilingual native art matrix passed 96 cases plus JA12 Sinhala catalogue
016 fallback. All eight Scholar Desk cases and 123 unit tests passed,
exact feature/PR/main/Pages CI green; both hosts 73/73 URLs verified.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v56 JA27/JA316 release:** 27/30 story-specific artwork, three
remaining gaps. Both new 960×640 editorial WebPs total 307,550 bytes.
Prior 25 story records are unchanged. JA27 uses exact paragraphs 5 and 8;
JA316 uses paragraph 3. The registry audits 32 entries, and the responsive
bilingual native art matrix passed 104 cases plus genuine JA12 Sinhala
catalogue 016 fallback. All eight Scholar Desk cases and 124 unit tests
passed, exact feature/PR/main/Pages CI green; both hosts 75/75 URLs verified.
JA316 is Sinhala catalogue 308, not 316. No source files, OCR uncertainty
flags, queue or reading status changed.

**Verified v57 JA407/JA547 release:** 29/30 story-specific artwork, one
remaining gap. Both new 960×640 editorial WebPs total 299,168 bytes.
Prior 27 story records are unchanged. JA407 uses exact paragraph 2;
JA547 uses paragraph 302. The registry audits 34 entries, and the responsive
bilingual native art matrix passed 112 cases plus genuine JA12 Sinhala
catalogue 016 fallback. All eight Scholar Desk cases and 125 unit tests
passed, exact feature/PR/main/Pages CI green; both hosts 77/77 URLs verified.
JA407 is Sinhala catalogue 396; JA547 is 541. JA547 image is symbolic
compassion at ¶302, not full-text evidence. JA12 remains the sole held gap.
No source files, OCR uncertainty flags, queue or reading status changed.

**Verified v58 metadata prerequisite (no artwork):** four existing JA12 USJ016 traditional-commentary actor receipts now publicly verified at ¶23/¶26. 29/30 independent art coverage and 34 registry entries unchanged; genuine JA12 summary-only decorative fallback remains. The separate JA12 art candidate may be tested only against these released exact receipts. No full-text certification, OCR edits or new historical claims.

**Verified v59:** JA12 USJ016 editorial mural released against existing paragraph23 pinned actor receipts. 30/30 indexed stories have independent artwork, 35 registry entries. The other 520 catalogue slots remain queued, not certified. Artwork is modern interpretation, not historical evidence or full-book provenance.
