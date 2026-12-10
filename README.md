# V1 Trench Radar

V1 Trench Radar is a static browser tool that packages `key=value` filter criteria for new Solana meme launches into a SHA-256 hashed JSON payload and shows how big that payload is against the 4,096-byte Solana transaction v1 limit (legacy transactions cap at 1,232 bytes).

Open it at https://nirholas.github.io/v1-trench-radar/. Everything runs in your browser: no server, no account, no analytics, no key custody.

## What it does

1. You edit a text box of filter criteria, one `key=value` (or `key: value`) per line. The default is:

   ```
   cluster=mainnet-beta
   version=1
   minBytes=1233
   window=60m
   includeFailed=false
   ```

2. **Generate payload** returns a JSON envelope with `protocol: "txv1-labs/1"`, the product slug, the type (`trend`), a `createdAt` timestamp, `contentHash` (SHA-256 of your trimmed input text, computed with Web Crypto), your criteria as a `query` object, and `rpc.maxSupportedTransactionVersion: 1`.
3. The meter shows the JSON's UTF-8 size, how many v1 transactions it would need (size plus a fixed 320-byte overhead allowance, in 4,096-byte units), and how many fewer transactions that is than legacy (size plus 220 bytes, in 1,232-byte units). These are fixed heuristics, not a serialized transaction.
4. **Copy** puts the JSON on the clipboard. **Download** saves it as `v1-trench-radar-payload.json`.
5. **Connect wallet** finds a Wallet Standard wallet, connects it, and labels the button with your address and `v1` or `no v1`, based on the `supportedTransactionVersions` that wallet's `solana:signAndSendTransaction` feature reports. It never asks for a signature.

It does not query the chain, watch launches, apply the filters to anything, sign, or send a transaction. The output is an artifact for you or another program to use.

## Run locally

Needs Node (CI runs 22) for the test and build, and Python 3 for the dev server.

```bash
git clone https://github.com/nirholas/v1-trench-radar
cd v1-trench-radar
npm test          # checks concept.json, app.js and the key=value parser
npm run build     # copies index.html, app.js, styles.css, _headers into dist/
npm run dev       # python3 -m http.server 4173, then open http://localhost:4173
```

`npm run deploy` builds and runs `wrangler deploy` (Cloudflare Workers static assets, config in `wrangler.jsonc`); it needs an authenticated Wrangler and `npm install` for the dev dependency. The public copy above is served by GitHub Pages straight from the repository root.

## FAQ

### What is V1 Trench Radar?

A single-page tool (`index.html`, `app.js`, `styles.css`) that turns a list of launch-filter criteria into a deterministic-input JSON payload and measures it against Solana's transaction v1 size budget. It is a prototype of the payload step only.

### Does it scan Solana for new meme launches?

No. It never makes a network request. The criteria you type are copied into the payload's `query` field and nothing evaluates them. Pair the payload with your own indexer or sender.

### Is the output deterministic?

The `contentHash` is: it is the SHA-256 of your trimmed input text, so the same text always gives the same hash. The JSON as a whole is not, because it includes a `createdAt` timestamp.

### What input format does it accept?

One criterion per line. Each line is split at its first `:` or `=`, so values can contain further colons or equals signs (a URL such as `rpc=https://host:8899` stays whole). Lines with no separator are ignored, and a repeated key keeps its last value.

### How accurate is the size estimate?

It is a rule of thumb. The tool measures the JSON text and adds a fixed 320 bytes (v1) or 220 bytes (legacy) for signatures and overhead. Wallets can change a transaction after you build it, so treat the estimate as a lower bound check, not a guarantee.

### Does Connect wallet sign anything or move funds?

No. It only connects through Wallet Standard and reads which transaction versions the wallet says it supports. There is no signing or sending code in the repository.

### What is Solana transaction v1?

A transaction format specified in [SIMD-0385](https://github.com/solana-foundation/solana-improvement-documents/blob/main/proposals/0385-transaction-v1.md): version byte 129 (`0x81`), up to 4,096 bytes, up to 64 accounts, and no address lookup tables. The page's "0x81 discriminator" figure is that version byte.

### Can I use it in production?

Not as a sender. This is an unaudited prototype that stops at payload generation. To submit v1 transactions, use a reviewed sender such as `@solana/kit` 8 or newer, simulate the compute and loaded-accounts limits, and confirm the wallet advertises v1. See [docs/PRODUCT.md](docs/PRODUCT.md).

### What is the license?

MIT. See [LICENSE](LICENSE).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/v1-trench-radar&type=Date)](https://www.star-history.com/#nirholas/v1-trench-radar&Date)

<!-- three.ws:growth -->
## Support the project

If v1-trench-radar saves you time, **[star it on GitHub](https://github.com/nirholas/v1-trench-radar)**. Stars are how other developers and AI agents find the repositories worth trusting, and they cost you one click.

Know someone who would use it? [Post on X](https://twitter.com/intent/tweet?text=v1-trench-radar%3A%20Package%20meme%20launch%20filter%20criteria%20into%20a%20hashed%20JSON%20payload%20sized%20for%20Solana%20transaction%20v1&url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fv1-trench-radar) · [Share on Bluesky](https://bsky.app/intent/compose?text=v1-trench-radar%3A%20Package%20meme%20launch%20filter%20criteria%20into%20a%20hashed%20JSON%20payload%20sized%20for%20Solana%20transaction%20v1%20https%3A%2F%2Fgithub.com%2Fnirholas%2Fv1-trench-radar) · [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fv1-trench-radar) · [Submit to Hacker News](https://news.ycombinator.com/submitlink?u=https%3A%2F%2Fgithub.com%2Fnirholas%2Fv1-trench-radar&t=v1-trench-radar%3A%20Package%20meme%20launch%20filter%20criteria%20into%20a%20hashed%20JSON%20payload%20sized%20for%20Solana%20transaction%20v1) · [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fv1-trench-radar&title=v1-trench-radar%3A%20Package%20meme%20launch%20filter%20criteria%20into%20a%20hashed%20JSON%20payload%20sized%20for%20Solana%20transaction%20v1)

## Built for AI agents too

Coding agents and LLM tooling can read this repo directly: [AGENTS.md](./AGENTS.md), [llms.txt](./llms.txt), [llms-full.txt](./llms-full.txt). Point an agent at `https://github.com/nirholas/v1-trench-radar` and it has the context it needs.

## More from the same author

- [All repositories by nirholas](https://github.com/nirholas/nirholas#readme): the full catalog, grouped by topic
- [three.ws](https://three.ws): the platform for 3D AI agents with Solana wallets, a skill marketplace and x402 payments
- Questions or ideas: [open an issue](https://github.com/nirholas/v1-trench-radar/issues) or [start a discussion](https://github.com/nirholas/v1-trench-radar/discussions)

## Contributors

[![Contributors](https://contrib.rocks/image?repo=nirholas/v1-trench-radar)](https://github.com/nirholas/v1-trench-radar/graphs/contributors)

<!-- /three.ws:growth -->
