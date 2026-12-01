# XRAY/Network

Source code for XRAY/Network products. Libraries are grouped by language, with packages directly
under their language folder. Each workspace owns its build and releases.

## Products

| Product | What it is | Folder |
| --- | --- | --- |
| JavaScript | XRAY SDK, Cardano protocol libraries, and the Mini App Bridge | [`js/`](js/) |
| C++ | Cardano protocol library concept | [`cpp/xray-cardano-lib/`](cpp/xray-cardano-lib/) |
| XRAY Libs wiki | Unified documentation for XRAY/JS and Cardano Lib | [`wiki/`](wiki/) |

## Related repositories

Mini apps, services, and sites live in their own repositories in the
[xray-network](https://github.com/xray-network) organization.

| Repository | What it is |
| --- | --- |
| [`xray-mini-app-template-react`](https://github.com/xray-network/xray-mini-app-template-react) | Template for new mini apps |
| [`xray-mini-app-builder`](https://github.com/xray-network/xray-mini-app-builder) | Connects a developer's local dev server to the XRAY SDK |
| [`xray-mini-app-cardano-wallet`](https://github.com/xray-network/xray-mini-app-cardano-wallet) | Cardano wallet |
| [`xray-mini-app-cardano-assets`](https://github.com/xray-network/xray-mini-app-cardano-assets) | Assets of the connected Cardano account |
| [`xray-mini-app-cardano-transactions`](https://github.com/xray-network/xray-mini-app-cardano-transactions) | Transactions of the connected Cardano account |
| [`xray-mini-app-cardano-explorer`](https://github.com/xray-network/xray-mini-app-cardano-explorer) | Cardano explorer |
| [`xray-mini-app-stake`](https://github.com/xray-network/xray-mini-app-stake) | Staking |
| [`xray-mini-app-ai`](https://github.com/xray-network/xray-mini-app-ai) | AI |
| [`xray-mini-app-governance`](https://github.com/xray-network/xray-mini-app-governance) | Governance |
| [`xray-mini-app-launchpad`](https://github.com/xray-network/xray-mini-app-launchpad) | Launchpad |
| [`xray-mini-app-minterr`](https://github.com/xray-network/xray-mini-app-minterr) | Minting |
| [`xray-mini-app-swap`](https://github.com/xray-network/xray-mini-app-swap) | Swap |
| [`xray-mini-app-graph-services`](https://github.com/xray-network/xray-mini-app-graph-services) | XRAY/Graph data services: Cardano node, db-sync, Ogmios, Koios, IPFS |
| [`xray-wiki`](https://github.com/xray-network/xray-wiki) | Wiki hub at wiki.xraynetwork.io |
| [`cdn`](https://github.com/xray-network/cdn) | Static assets, fonts, and data files at cdn.xraynetwork.io |

## Development

To work on a project, open its folder and follow its README. There is no root install or build.

Projects that link the SDK locally need it built first. Run `npm ci` and `npm run build` from
`js/` to build both the Cardano protocol packages and the SDK.

Contributors and coding agents: see [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE), except third-party material, which keeps its own license; see
[`LICENSE-THIRD-PARTIES.md`](LICENSE-THIRD-PARTIES.md).
