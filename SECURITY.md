# Security

V1 Trench Radar never requests or stores a seed phrase or private key. Wallet connection is client-side and optional. The current release generates and measures payloads but does not broadcast transactions. Treat generated payloads as untrusted until reviewed. Report vulnerabilities privately through [GitHub Security Advisories](https://github.com/nirholas/v1-trench-radar/security/advisories/new), not a public issue.

<!-- pq-crypto:start -->
## Cryptography and post-quantum readiness

Reviewed 2026-12-10 against NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), NIST IR 8547 and NSA CNSA 2.0.

| Area | What this repository uses | Quantum status |
|---|---|---|
| Transport | Static HTML, CSS and JavaScript served by Cloudflare Workers static assets (`wrangler.jsonc`). The page calls no API. Node.js only runs `build.mjs` and `tests.mjs`, offline. | Cloudflare terminates TLS and offers the hybrid X25519MLKEM768 key exchange (X25519 plus ML-KEM-768, FIPS 203) to every browser that supports it, which includes current Chrome, Edge, Firefox and Safari. Nothing to configure here. |
| Hashing | SHA-256 through Web Crypto (`crypto.subtle.digest`) for each artifact's content digest. | SHA-256 keeps about 128 bits of preimage security against Grover search. No change needed. |
| Wallet connection | Asks a Wallet Standard wallet for the connected account and reads whether it supports v1 transactions. It never asks the wallet to sign, never sees a key or seed phrase, and broadcasts nothing. | Nothing here signs. Account keys stay in the user's wallet: Solana Ed25519 keys are quantum-vulnerable, and moving off them is a wallet and protocol change, on the dates below. |

Dates that apply: NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable signatures and key establishment (RSA, ECDSA, EdDSA, ECDH) after 2030 and disallows them after 2035, and disallows 112-bit symmetric ciphers in 2030. CNSA 2.0 requires quantum-resistant algorithms in new US National Security System acquisitions from 2027-01-01. AES-256 and SHA-256 or stronger keep their security margin against quantum search.

Report a weakness in this section the same way as any other vulnerability. To re-run the scan: `node scripts/pq-scan.mjs <path-to-this-repo>` from [nirholas/three.ws](https://github.com/nirholas/three.ws).
<!-- pq-crypto:end -->
