# XRAY/Network

Source code for XRAY/Network products. Libraries are grouped by language, with packages directly
under their language folder. Each workspace owns its build and releases.

## Products

| Product | What it is | Folder |
| --- | --- | --- |
| JavaScript | XRAY SDK, Cardano protocol libraries, and the Mini App Bridge | [`js/`](js/) |
| C++ | Cardano protocol library concept | [`cpp/xray-cardano-lib/`](cpp/xray-cardano-lib/) |
| XRAY Libs wiki | Unified documentation for XRAY/JS and Cardano Lib | [`wiki/`](wiki/) |

## Development

To work on a project, open its folder and follow its README. There is no root install or build.

Projects that link the SDK locally need it built first. Run `npm ci` and `npm run build` from
`js/` to build both the Cardano protocol packages and the SDK.

Contributors and coding agents: see [`AGENTS.md`](AGENTS.md).

## License

[MIT](LICENSE), except third-party material, which keeps its own license; see
[`LICENSE-THIRD-PARTIES.md`](LICENSE-THIRD-PARTIES.md).
