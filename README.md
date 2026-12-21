# Jātaka Cosmos · පන්සිය පනස් ජාතක කතා

A Sinhala-first pilot for discovering Jātaka stories, exploring story characters, and reading the underlying sources. Traditional Sinhala catalogue numbers are kept separate from Pāli edition identifiers. Canonical Pāli verses, Chalmers's English narrative commentary, the Sinhala catalogue, and newly written reading summaries are visibly distinguished.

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

See [Architecture](docs/ARCHITECTURE.md) and [Ontology](docs/ONTOLOGY.md). This is a three-story source and UX pilot, not a complete catalogue or independent translation. Graph links cite commentary appearances only, not cross-story historical identities. The optional future 3D, learning quiz, and MCP layers are not part of this release.

Pinned source verification: `node scripts/verify-sources.mjs` (network needed; `JATAKA_SOURCE_FIXTURES` can point to an authorized local snapshot). See [Source register](docs/SOURCE_REGISTER.md) and [verification report](graph/verification_report.json). For GitHub Pages, select GitHub Actions as the publishing source; the Pages workflow builds and tests before uploading the artifact. Report a live link only after checking the actual deployment.
