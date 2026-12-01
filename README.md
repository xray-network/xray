# XRAY/Network

Source code for XRAY/Network products. Libraries are grouped by language, with packages directly
under their language folder. Each workspace owns its build and releases.

## Products

| Product | What it is | Folder |
| --- | --- | --- |
| JavaScript | XRAY SDK, Cardano protocol libraries, and the Mini App Bridge | [`js/`](js/) |
| C++ | Cardano protocol library concept | [`cpp/xray-cardano-lib/`](cpp/xray-cardano-lib/) |
| XRAY Libs wiki | Unified documentation for XRAY/JS and Cardano Lib | [`wiki/`](wiki/) |
| XRAY/Graph | Blockchain data services: Cardano node, db-sync, Ogmios, Koios, IPFS | [`mini-app-graph-services/`](mini-app-graph-services/) |
| XRAY CDN | Static assets, fonts, and data files | [`cdn/`](cdn/) |
| XRAY/Network homepage | Homepage | [`homepage/`](homepage/) |
| XRAY/Foundation | Foundation | [`foundation/`](foundation/) |

## Mini apps

Mini apps run inside XRAY hosts through the Mini App Bridge in XRAY/JS.

| Mini app | What it is | Folder |
| --- | --- | --- |
| XRAY/Builder | Connects a developer's local dev server to the XRAY SDK | [`mini-app-builder/`](mini-app-builder/) |
| Cardano Wallet | Cardano wallet | [`mini-app-cardano-wallet/`](mini-app-cardano-wallet/) |
| Cardano Assets | Assets of the connected Cardano account | [`mini-app-cardano-assets/`](mini-app-cardano-assets/) |
| Cardano Transactions | Transactions of the connected Cardano account | [`mini-app-cardano-transactions/`](mini-app-cardano-transactions/) |
| Cardano Explorer | Cardano explorer | [`mini-app-cardano-explorer/`](mini-app-cardano-explorer/) |
| Stake | Staking | [`mini-app-stake/`](mini-app-stake/) |
| AI | AI | [`mini-app-ai/`](mini-app-ai/) |
| Governance | Governance | [`mini-app-governance/`](mini-app-governance/) |
| Launchpad | Launchpad | [`mini-app-launchpad/`](mini-app-launchpad/) |
| Minterr | Minterr | [`mini-app-minterr/`](mini-app-minterr/) |
| Swap | Swap | [`mini-app-swap/`](mini-app-swap/) |

## Development

To work on a project, open its folder and follow its README. There is no root install or build.

After cloning, fetch the Graph submodule with `git submodule update --init`. Projects that link the
SDK locally need it built first. Run `npm ci` and `npm run build` from `js/` to build both the
Cardano protocol packages and the SDK.

Contributors and coding agents: see [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE), except third-party material, which keeps its own license; see
[`LICENSE-THIRD-PARTIES.md`](LICENSE-THIRD-PARTIES.md).
