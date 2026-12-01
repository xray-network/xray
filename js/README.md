# XRAY JavaScript workspace

This npm workspace contains the XRAY JavaScript SDK and the Cardano protocol libraries it uses.
Packages live directly under `js/` and publish as `@xray-network/<folder-name>`.

| Package | Purpose |
| --- | --- |
| [`xray-cardano-lib-core`](xray-cardano-lib-core/) | CBOR, encoding, collections, numbers, and network primitives |
| [`xray-cardano-lib-crypto`](xray-cardano-lib-crypto/) | Hashes, keys, signatures, and encryption |
| [`xray-cardano-lib-chain`](xray-cardano-lib-chain/) | Cardano eras, ledger models, addresses, validation, and transaction building |
| [`xray-cardano-lib-cip`](xray-cardano-lib-cip/) | Supported Cardano Improvement Proposal APIs |
| [`xray-cardano-lib-plutus`](xray-cardano-lib-plutus/) | Plutus Data, UPLC, cost models, contexts, and evaluation |
| [`xray-cardano-lib`](xray-cardano-lib/) | Public Cardano protocol facade |
| [`xray-js-cardano`](xray-js-cardano/) | Application-facing Cardano API |
| [`xray-js-mini-app-bridge`](xray-js-mini-app-bridge/) | Versioned iframe transport, adapters, React bindings, and testing utilities |
| [`xray-js`](xray-js/) | Public SDK subpath exports |

The SDK exposes APIs through feature and blockchain subpaths such as `@xray-network/xray-js/cardano`.
The Mini App Bridge also documents [Platform v1](xray-js-mini-app-bridge/README-PLATFORM.md),
[Cardano v1](xray-js-mini-app-bridge/README-CARDANO.md), and
[Cardano CIP-30 v1](xray-js-mini-app-bridge/README-CARDANO-CIP30.md).

## Development

Use Node.js 20.19 or newer and npm 10.8.x. Run these commands from `js/`.

```sh
npm ci
npm run build
npm run check
```

The build compiles the Cardano project references first, then builds the SDK packages against the
workspace dependencies. The check runs typechecking, the Cardano and SDK test suites, and the Cardano
package smoke test. Live SDK integration tests run separately with `npm run test:integration`.

The [XRAY Libs wiki](../wiki/) documents the SDK and Cardano Lib in one site.
