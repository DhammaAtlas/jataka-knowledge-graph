# ROADMAP & SCHEDULE UPDATE FOR BABA — STAGED EXECUTION (VERIFY 1 LINE, SAṂSĀRA THREAD & DHAMMAATLAS MCP SERVER)

Repository: https://github.com/DhammaAtlas/jataka-knowledge-graph
Live Sites: https://jataka-cosmos.laceypigeon64.chatgpt.site/ | https://dhammaatlas.github.io/jataka-knowledge-graph/
Tipiṭaka Reference (READ-ONLY — DO NOT MODIFY): https://github.com/chamarairesh1982/tipitaka-knowledge-grap

## SCHEDULING & EXECUTION RULES
- Continue running on the existing **hourly schedule at `:15` past the hour** (staggered with the 30-minute Tipiṭaka task; never modify or interfere with Tipiṭaka).
- Keep bulk new-story ingestion paused until the existing 30 stories meet the full-book quality gate.
- Execute the 3 breakthrough stages below **sequentially (one stage per PR / run)** so every release stays clean, tested, and green on `main`.
- Use **100% free, open-source tools and free-tier hosting only**. Preserve all provenance receipts, SHA-256 hashes, OCR uncertainty flags, and strict separation between canonical Pāli, commentary, and editorial layers.

---

## STAGE 1 (VERIFIED RELEASE) — "VERIFY 1 LINE" COMMUNITY OCR PROOFREADING MODAL
Branch: `feat/verify-1-line-ocr`
1. Inside `web/puskola-book.mjs`, add a subtle inline button on every flagged uncertain Sinhala line (`sinhala_unresolved_lines` in JA28, and upcoming JA1/JA3 OCR rows):
   - Sinhala: `මෙම පේළිය සත්‍යාපනය කරන්න` | English: `Verify this line`
2. Clicking it opens a clean, accessible modal displaying:
   - The 280-DPI printed line crop (or exact page region) directly above the current OCR text.
   - An editable Sinhala text input pre-filled with the current OCR reading + optional note.
   - A `Submit Correction` button that opens a pre-populated GitHub Issue URL (`https://github.com/DhammaAtlas/jataka-knowledge-graph/issues/new?...`) containing structured JSON/YAML: `story_id`, `line_ref`, `original_ocr`, `proposed_sinhala`, and `source_sha256`.
3. Pure client-side URL generation (zero backend, zero tracking). Add a Chromium smoke test verifying the modal and generated GitHub Issue URL on `JA28`.

---

## STAGE 2 (NEXT ELIGIBLE HOURLY RUN) — "SAṂSĀRA THREAD" (3D FLY-THROUGH ACROSS VERIFIED LIVES)
Branch: `feat/samsara-thread-flythrough`
1. Upgrade `web/hero-constellation.mjs` with a **`භව චාරිකාව / Fly Across Lives`** mode:
   - Provide a character selector listing figures with multiple verified commentary appearances (e.g., Bodhisatta, Devadatta, Brahmadatta, Ānanda).
   - When selected, draw a glowing golden thread connecting that character's verified story stars in 3D space.
   - Smoothly animate the Three.js camera from star to star (with `Next Life →` / `Play` controls).
   - At each stop, show a floating **Evidence Card** with: Story Title, Role in that life, Pāli Gāthā ref, exact paragraph-pinned commentary receipt (explicitly labeled *Traditional Commentary Appearance*, never historical fact), and a direct `Open Book` button.
2. Provide the exact same step-by-step timeline in the **2D fallback** and for `prefers-reduced-motion`.
3. Add a Chromium smoke test verifying the thread renders and steps cleanly in both `si` and `en`.

---

## STAGE 3 (AFTER STAGE 2 MERGES) — KEYLESS, READ-ONLY "DHAMMAATLAS MCP SERVER"
Branch: `feat/dhammaatlas-mcp-server`
Build a public, read-only, keyless **Model Context Protocol (MCP)** server inside `mcp/` (deployable on free-tier Cloudflare Workers or GitHub Pages-backed static edge worker) that reads directly from our verified static JSON shards (`web/stories.json`, `packs/catalogue/catalogue.json`, `graph/verification_report.json`):
1. **Supported Read-Only MCP Tools:**
   - `search_jatakas(query, lang, virtue, character)` — searches the 550 catalogue and verified stories, returning Sinhala & Pāli numbers, titles, and verification status.
   - `get_jataka_story(id)` — returns verified Pāli gāthā, full-text status, source receipts, SHA-256 hashes, and unresolved OCR flags (never fabricated text).
   - `trace_character_appearances(character)` — returns all verified commentary appearances with exact paragraph-pinned locators.
   - `get_verification_report()` — returns live audit counts and source provenance scope.
2. **Documentation & Discovery:**
   - Add a compact **"Connect Your AI (MCP)"** section in the website footer/about drawer and `README.md` with one-line copyable setup commands for Claude Code, Codex, and MCP-compatible clients (read-only, no API key required), plus a clear note to always inspect the cited verse/receipt.
3. **Tests:**
   - Add automated unit/integration tests for every MCP tool endpoint verifying schema validity, receipt inclusion, and zero hallucinated records.

---

## QUALITY GATES FOR EVERY STAGE
1. Sync `main` -> create feature branch -> implement -> update `docs/ROADMAP.md` and `docs/RUN_HISTORY.md`.
2. Run `npm test`, `npm run build`, and headless Chromium smoke tests (desktop 1440px + mobile 390px, Day + Night contrast checks).
3. Open PR -> confirm CI passes -> merge to `main` -> deploy to both GitHub Pages and the ChatGPT Site -> report back with live links, test counts, and next scheduled stage.


## Current status (22 December 2026, 21:21 UK)
- Latest exact release on main and both live sites: [07f8be6](https://github.com/DhammaAtlas/jataka-knowledge-graph/commit/07f8be6a774978bf2e1773814d8d033079754a82) ([PR #6](https://github.com/DhammaAtlas/jataka-knowledge-graph/pull/6)), ChatGPT Site v37 and GitHub Pages. 87 unit tests, exact source audit, static build, native Chromium and exact CI gates passed; Pages 36/36 byte-exact, Site 36/36 verified (34 byte-exact; two HTML byte-identical after removing only the observed Cloudflare hosting challenge script).
- Stage 1 complete. Existing four JA28 uncertain rows retain their flags; user-controlled GitHub Issue draft, human and CI review mandatory. Actual live modal 138:13 and exact URL verified; no issue submitted.
- Stage 2 Saṃsāra Thread: next eligible hourly :15 run (22:15 UK planned), locally staged only. Independent feature/PR/main CI and both live gates required. Stage 3 MCP remains subsequent.
- Existing hourly schedule unchanged; new story ingestion paused until existing 30-story full-book quality gate. All 407 JA1/JA3 source-audit rows and 134 commentary pins preserved; JA28 only provisional source-complete reader with four unresolved lines.

## Previous roadmap (historical)
# Scope and next priorities

1. Verify and deploy the small first release; verify both public surfaces from the same main revision.
2. Expand the source register and reconcile edition-specific numbering, starting with a small license-audited chapter or set of stories.
3. Add precise passage receipts for character identity and roles; explicitly separate traditional identifications from history.
4. Add a 3D enhancement only after accessibility and mobile fallback tests, without degrading the keyboard-first reading experience.
5. Add sharded retrieval, virtue comparison, offline-friendly reading and compatible read-only MCP only after real coverage.
