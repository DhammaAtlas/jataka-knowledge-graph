# Jātaka Cosmos · පන්සිය පනස් ජාතක කතා

A Sinhala-first explorer for discovering Jātaka stories, exploring story characters, and reading the underlying sources. Traditional Sinhala catalogue numbers are kept separate from Pāli edition identifiers. Canonical Pāli verses, public-domain English commentary editions, the Sinhala catalogue, and newly written reading summaries are visibly distinguished.

[Open Jātaka Cosmos](https://jataka-cosmos.laceypigeon64.chatgpt.site/)

The current collection has twenty-three verified stories, 96 exact Pāli segments, 69 primary source receipts and 97 story-scoped character appearances. Eighty-six appearances have pinned commentary-paragraph receipts.

The manuscript reader includes a keyboard-accessible celestial astrolabe, visible localized graph labels, source receipts, story/character/virtue filters, and a flat accessible view. The production build checks report totals against the corpus, then copies the exact verification report into the public bundle. Appearance links are commentary-scoped; theme links are editorial navigation, not historical identifications or proven doctrinal causality.

```sh
npm test
npm run build
python3 -m http.server --directory dist 4173
```

Open the localhost address printed by Python. Static assets use relative URLs; deploy `dist/` only after testing, without posting raw source snapshots. No build dependencies, paid services, tracking, or sign-in. Bookmarks and preferences stay on the device.

```text
Reviewed source register -> Versioned story data -> Verify shape + scope -> Static build
                                      |-> Story search + bilingual reader
                                      |-> Keyboard-accessible appearance graph
```

See [Architecture](docs/ARCHITECTURE.md) and [Ontology](docs/ONTOLOGY.md). This is a verified selection, not a complete catalogue or independent translation. The optional manual 3D perspective preserves an accessible flat view; linked themes are editorial, and character links stay inside their own commentary story. Vessantara and the Wood Gatherer open with clearly marked family excerpts and a bilingual content note; the full editorial summary is optional. The Vessantara [edition registry](packs/verse-alignments.json) keeps the selected MS stanza 224 distinct from Cowell/Rouse 226. A quiz and an MCP server are not yet part of this release.

Pinned source verification: `node scripts/verify-sources.mjs` (network and Poppler `pdftotext` needed; `JATAKA_SOURCE_FIXTURES` can point to an authorized local snapshot). See [Source register](docs/SOURCE_REGISTER.md) and [verification report](graph/verification_report.json). For GitHub Pages, select GitHub Actions as the publishing source; the Pages workflow builds and tests before uploading the artifact. Report a live link only after checking the actual deployment.
