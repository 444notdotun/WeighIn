# Helper scripts

Run helper scripts from the repository root.

| Script | Purpose | Prerequisites | Example |
| --- | --- | --- | --- |
| `scripts/check-bundle-size.js` | Check bundle size against a threshold. Supports `--path`, `--max-mb`, `--strict`, and `--help`. | Node.js; built bundle. | `node scripts/check-bundle-size.js --strict` |
| `scripts/check-license-headers.js` | Check source files for recognized SPDX/license headers. Supports `--dir` and `--help`. | Node.js. | `node scripts/check-license-headers.js --dir src` |
| `scripts/check-markdown-links.cjs` | Validate maintained Markdown links and heading anchors. | Node.js. | `node scripts/check-markdown-links.cjs` |
| `scripts/check-repo-hygiene.sh` | Check repository hygiene rules. | Bash. | `bash scripts/check-repo-hygiene.sh` |
| `scripts/compare-wasm.sh` | Compare WASM artifacts. | Bash; built WASM artifacts. | `bash scripts/compare-wasm.sh` |
| `scripts/format-diff.js` | Format benchmark diff output. | Node.js. | `node scripts/format-diff.js --help` |
| `scripts/generate-fixture-schema.cjs` | Generate the fixture JSON Schema. | Node.js. | `node scripts/generate-fixture-schema.cjs` |
| `scripts/init-config.js` | Create a starter `weighin.toml`. Supports `--force`, `--output`, and `--help`. | Node.js. | `node scripts/init-config.js --output weighin.toml` |
| `scripts/mock-rpc-response.js` | Generate mock Soroban RPC JSON-RPC responses. Supports resource flags and `--help`. | Node.js. | `node scripts/mock-rpc-response.js --cpu 500 --memory 1024 --bytes 256` |
| `scripts/package-provenance.cjs` | Generate or verify package provenance. | Node.js; Git. | `node scripts/package-provenance.cjs --verify` |
| `scripts/start-local-network.sh` | Start the local Stellar/Soroban test environment. | Bash; Docker and local-network prerequisites. | `bash scripts/start-local-network.sh` |
| `scripts/validate-fixtures.js` | Validate fixture JSON. Supports `--json` and `--help`. | Node.js; built `dist/`. | `node scripts/validate-fixtures.js --json weighin-fixtures.json` |
| `scripts/verify-local-sidecar-isolation.cjs` | Verify local sidecar isolation state. | Node.js. | `node scripts/verify-local-sidecar-isolation.cjs` |
| `scripts/wait-for-local-network.cjs` | Wait for the local network to become ready. | Node.js; running local network. | `node scripts/wait-for-local-network.cjs` |

Offline scripts do not require Docker or live RPC access. Network and Docker scripts are not offline.
