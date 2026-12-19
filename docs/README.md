# Web Utils Documentation 📚

Welcome to the **Web Utils** documentation. This directory provides comprehensive technical guides, architectural overviews, tool references, and contribution guidelines for the Web Utils platform.

---

## 📑 Table of Contents

| Document | Description |
| :--- | :--- |
| **[Architecture](./ARCHITECTURE.md)** | Technical design, client-side privacy philosophy, WebAssembly runtimes, and application layout. |
| **[Project Structure](./STRUCTURE.md)** | Where code lives: folder rules, naming, dependency direction, and the add-a-tool checklist. |
| **[Workers](./WORKERS.md)** | Typed Web Worker protocol, client, fallbacks, and how to add a worker. |
| **[WebAssembly](./WASM.md)** | WASM decision matrix, JS API, `wasm-pack` build, and CI policy. |
| **[Performance](./PERFORMANCE.md)** | Benchmark matrix, bundle budgets, and profiling notes. |
| **[Tools Guide](./TOOLS.md)** | In-depth feature breakdown for all developer utilities, visualizers, editors, and formatters. |
| **[Contributing](./CONTRIBUTING.md)** | How to set up local development, follow commit conventions, and open pull requests. |
| **[Deployment & Builds](./DEPLOYMENT.md)** | Production build, GitHub Pages deploys behind Cloudflare, IndexNow, and SEO. |
| **[Design System](./DESIGN.md)** | Visual language, colours, typography, layout and component rules for every page. |
| **[MCP Server](../README.md#-mcp-server-for-ai-agents)** | The `/mcp` endpoint that exposes the tools to AI agents, and how to connect a client. |
| **[Extensions](../extension/README.md)** | Claude Desktop, Chrome and VS Code extensions: building, installing and packaging. |
| **[Security Policy](../.github/SECURITY.md)** | How to report a vulnerability privately, and what is in scope. |
| **[Getting Help](../.github/SUPPORT.md)** | Where to ask questions, suggest ideas and report bugs. |

---

## 🌐 Quick Links

- **Live Application**: [webutils.site](https://webutils.site)
- **GitHub Repository**: [nishanth-kj/Web-Utils](https://github.com/nishanth-kj/Web-Utils)
- **Issue Tracker**: [GitHub Issues](https://github.com/nishanth-kj/Web-Utils/issues)
- **Discussions**: [Questions, ideas and show-and-tell](https://github.com/nishanth-kj/Web-Utils/discussions)

---

## 💡 About Web Utils

Web Utils is designed to replace fragmented, ad-heavy online developer converters with a unified, high-performance, and privacy-respecting browser workspace.

### Core Principles
1. **Privacy First**: 100% of data processing, parsing, code execution tracing, and media encoding happens directly inside your web browser. No code, snippets, or files are sent to remote servers.
2. **Speed & Modern Standards**: Built on **Next.js 16** and **Turbopack**, utilizing WebAssembly (`Pyodide`, `sql-wasm`) and native browser APIs (`Canvas`, `MediaRecorder`, `SubtleCrypto`).
3. **Zero Friction**: Every tool works immediately upon opening the page without requiring user accounts, authentication tokens, or software installation.
