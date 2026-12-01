# XRAY Libs wiki

The `xray-libs` Rspress app serves documentation for the JavaScript SDK and Cardano protocol libraries.

| Page | Public path |
| --- | --- |
| XRAY Libs | `/xray-libs/` |
| XRAY JS | `/xray-libs/js/` |
| XRAY Cardano Lib | `/xray-libs/cardano-lib/` |

The site builds to `build/xray-libs/`. The `wiki-xray-libs-docs` Worker serves that prefix on
`wiki.xraynetwork.io`. Development and preview use port 10006.

Run these commands from `wiki/`.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

The [contribution guide](CONTRIBUTING.md), [architecture decisions](src/adr/), and
[Cardano Lib reference source](reference/cardano-lib/) live alongside the published pages.

Run `npm run deploy` to build and publish through Wrangler.
