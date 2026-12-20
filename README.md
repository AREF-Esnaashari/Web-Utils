<div align="center">

<img src="public/logo.svg" alt="Web Utils logo" width="96" height="96" />

# Web Utils

**Free, privacy-first browser tools for files, code and data.**

<p>
  <a href="https://webutils.site"><img alt="Website" src="https://img.shields.io/badge/website-webutils.site-0ea5e9" /></a>
  <a href="https://github.com/nishanth-kj/Web-Utils/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/nishanth-kj/Web-Utils/ci.yml?branch=main&amp;label=CI" /></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/github/license/nishanth-kj/Web-Utils" /></a>
</p>

[Website](https://webutils.site) · [All tools](docs/TOOLS.md) · [Docs](docs/README.md) · [Contributors](https://webutils.site/contributors) · [Report a bug](https://github.com/nishanth-kj/Web-Utils/issues)

</div>

## About

Web Utils is a collection of small tools for PDFs, images, video, audio, text, code and data. Everything runs in your browser: files never leave your device, and there is no sign-up.

- **Private** — processing happens locally; nothing is uploaded.
- **Fast** — a static Next.js site that works offline once loaded.
- **Open source** — MIT licensed and built in the open.

The full list of tools is in [docs/TOOLS.md](docs/TOOLS.md).

| Tool | Description |
| :--- | :--- |
| [Hashtag Formatter](/hashtag-formatter) | Format hashtags, choose spaces or new lines, and optionally remove duplicates. |
| [Roman Numeral Converter](/roman-numeral-converter) | Convert numbers to Roman numerals and back (1 to 3999), with strict validation. |
| [Fancy to Plain Text](/fancy-to-plain-text) | Normalize compatible styled Unicode text and optionally remove strike or underline overlays. |
| [Meta Tag Generator](/meta-tag-generator) | Generate escaped title, description, canonical URL and Open Graph tags. |
| [Split Bill Calculator](/split-bill-calculator) | Split a bill and tip evenly with accurate cent rounding. |
| [URL Parser](/url-parser) | Parse URLs into protocol, host, port, path segments, decoded query parameters, and hash fragment. |

## MCP server

AI agents can use the text and data tools through the MCP server at `https://webutils.site/mcp`:

```json
{ "mcpServers": { "web-utils": { "type": "http", "url": "https://webutils.site/mcp" } } }
```

## Getting started

Requires Node.js 22 or later.

```bash
git clone https://github.com/nishanth-kj/Web-Utils.git
cd Web-Utils
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm run lint` / `npm run typecheck` | Check code style and types |
| `npm test` | Run the unit tests |
| `npm run test:e2e` | Run the browser smoke tests (after a build) |

## Contributing

Contributions are welcome. Read the [Contributing Guide](docs/CONTRIBUTING.md) before opening a pull request, and follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues privately as described in [SECURITY.md](.github/SECURITY.md).

## License

[MIT](LICENSE)
