# DhammaAtlas Jātaka read-only MCP

Stage 3 release candidate: local stdio and stateless JSON Streamable HTTP (MCP 2025-11-25 / 2025-06-18 / 2025-03-26) share four deterministic tools. No API key, database, LLM, write operation, external user tracking or arbitrary URL fetching. HTTP transport supports JSON responses, POST notifications (202); GET/DELETE sessions or SSE are not offered. The 2026-07-28 stateless protocol is not implemented; clients must support a listed 2025 revision.

## Connect locally

```sh
npm ci
npm run build
npm run mcp
```

Claude Code: `claude mcp add jataka -- node /absolute/path/to/jataka-knowledge-graph/mcp/stdio.mjs`

Codex: `codex mcp add jataka -- node /absolute/path/to/jataka-knowledge-graph/mcp/stdio.mjs`

Expected public endpoint after verified deployment (do not assume the candidate is live):

```sh
claude mcp add --transport http jataka https://jataka-cosmos.laceypigeon64.chatgpt.site/api/mcp
codex mcp add jataka --url https://jataka-cosmos.laceypigeon64.chatgpt.site/api/mcp
```

## Tools

| Tool | Parameters | Grounding |
|---|---|---|
| search_jatakas | query, lang=si/en/pi, virtue, character, limit=20 (max 50), offset=0 | 550 catalogue slots; 30 indexed identities; 520 queued records contain only their catalogue evidence, no inferred Pāli number. Virtues are editorial; name match is not identity. |
| get_jataka_story | id (e.g. ja28 or si:028) | Exact canonical excerpt and segments, all three pinned receipts, provisional/summary reader status and exact unresolved OCR flags where known. Bare numbers are intentionally not interpreted. |
| trace_character_appearances | character, limit=20 (max 50), offset=0 | Existing paragraph-pinned story-scoped roles only, excludes unpinned roles; explicit Saṃsāra closing-identification evidence separately paginated, not historical identity/chronology. |
| get_verification_report | none | Exact audit report plus coverage metadata. |

Every answer must be checked against the cited textual source, not treated as historical proof. The server returns no new source text. A zero result or catalogue-only result means the requested record lacks indexed evidence. It does not prove absence in the tradition. No new ingestion/reader promotion.

## Hosting

`npm run build` produces the same GitHub Pages static site, plus a minimal localized footer disclosure. GitHub Pages cannot execute MCP; the HTTP endpoint is a separate Worker on the existing ChatGPT Site once verified. Standalone free Cloudflare Workers deployment is also configured by `wrangler.toml`: static assets + Worker environment ASSETS binding, only /api/mcp routed to worker. Do not create paid accounts or alter existing domains.

`npm run build:site-worker` produces `site-worker-dist/server/index.js` (single ESM Worker) and `manifest.json` with MIME, exact SHA-256 and byte lengths. For ChatGPT Sites where an ASSETS binding is not documented, the Site adapter proxies only exact allowlisted immutable raw GitHub paths at a repository commit SHA with hash checks; the corpus, images, fonts and raw assets are not bundled. All static bytes map to existing public `web/` or `graph/` files, except generated `catalogue.json` whose already-public output is mirrored to `mcp/release-assets/catalogue.json` and exact-byte checked by CI. No caller-supplied URL or path can become an arbitrary fetch. A mismatch is 503, never mixed-release content. The old Site Worker remains pinned to its earlier commit even as Pages advances.

By default the worker build uses `git rev-parse HEAD`; release from a clean exact commit. Alternatively set `JATAKA_ASSET_BASE=https://raw.githubusercontent.com/DhammaAtlas/jataka-knowledge-graph/<40-hex-commit>/` to its exact verified commit. Do not use `main`, a mutable tag or a Pages route. When a future corpus/catalogue change occurs, rebuild, copy only the public generated `dist/catalogue.json` to the release mirror, and commit the matching output. CI checks every byte against the source-path mapping. Use `npm run mcp:grounding` for the isolated bundled worker; `JATAKA_MCP_URL=https://<verified-host>/api/mcp npm run mcp:grounding` probes an explicit live endpoint. The static Pages release must still be green before Site deployment.

The 100 KiB gzip bundle guard runs in CI. All request bodies capped at 64 KiB; public server is keyless; client-origin validation rejects a mismatched Origin; all unknown tools reject; no data modification. This is a small read-only service with bounded queries, not a guarantee of availability beyond free hosting budgets. Endpoint status is verified with JSON-RPC initialize/list/call, scope and receipt checks, plus exact public asset manifests. Check the latest run history for live verification status.
