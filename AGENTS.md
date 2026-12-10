# AGENTS.md

Operating notes for AI coding agents working in this repository. Everything here is derived from the files in the tree; update it when the facts change.

## What this repository is

Static browser tool that packages key=value filter criteria for new Solana meme launches into a SHA-256 hashed JSON payload and measures it against the 4,096-byte transaction v1 limit.

The Generate button builds a JSON envelope (protocol `txv1-labs/1`, type `trend`, `contentHash`, `query`, `rpc.maxSupportedTransactionVersion`) from the textarea and sizes it with fixed overhead constants (320 bytes for v1, 220 for legacy). It does not scan the chain, filter anything, sign or send.

- Source: https://github.com/nirholas/v1-trench-radar
- Live: https://nirholas.github.io/v1-trench-radar/ (GitHub Pages, legacy build from the root of `main`)
- License: MIT (see `LICENSE`)

## Layout

- `index.html`, `app.js`, `styles.css`: the whole tool. No framework, no bundler, no runtime dependencies. `app.js` is an ES module loaded by `index.html`; it runs DOM code on import, so it cannot be imported from Node.
- `concept.json`: product metadata (slug, kind, size limits). `tests.mjs` reads it.
- `tests.mjs`: Node test script (no test framework). It also extracts the `fields()` parser from `app.js` source and runs it.
- `build.mjs`: copies `index.html`, `app.js`, `styles.css`, `_headers` into `dist/` for Cloudflare Workers (`wrangler.jsonc`).
- `docs/PRODUCT.md`: product brief. `llms.txt`, `llms-full.txt`: LLM-facing summaries of the README.

## Commands

| Task | Command |
|---|---|
| test | `npm test` (plain `node tests.mjs`, no install needed) |
| build | `npm run build` (writes `dist/`, which is gitignored) |
| serve | `npm run dev` (`python3 -m http.server 4173`) |
| deploy | `npm run deploy` (Wrangler, needs an authenticated Cloudflare account; not part of normal work) |

## Rules

- Keep it dependency-free and client-only: no `fetch`, no analytics, no key handling. The README and SECURITY.md promise that.
- When you change what the tool outputs or accepts, update the README "What it does" and FAQ, the `<title>` and meta description in `index.html`, `llms.txt`/`llms-full.txt`, and the tests, in the same commit.
- Do not create or edit anything under `.github/workflows/`.
- `createdAt` is in the JSON, so the payload is not byte-stable between runs; only `contentHash` (SHA-256 of the trimmed input) is.
- No TODO comments, stubs or placeholder data. Commit messages describe the change.
- Security issues: follow `SECURITY.md`, never a public issue.
