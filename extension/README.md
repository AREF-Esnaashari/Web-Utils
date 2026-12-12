# Web Utils extensions

Three extensions bring the Web Utils tools into other apps. All three run the same tool code as the website's MCP endpoint ([`lib/mcp/server.ts`](../lib/mcp/server.ts)), so a tool behaves the same everywhere.

| Folder | For | What it gives you |
| :--- | :--- | :--- |
| [`claude-desktop/`](claude-desktop) | Claude Desktop | A local MCP server, so Claude can call the tools offline |
| [`chrome/`](chrome) | Chrome, Edge, Brave | A toolbar popup that runs any tool on text you paste |
| [`vscode/`](vscode) | VS Code | Editor commands that run tools on your selection, plus the MCP server for agent mode |

The 12 tools: base64 encode and decode, SHA hashes, UUIDs, JSON formatting (with optional repair), XML formatting, JSON↔YAML and CSV↔JSON conversion, URL encoding, Unix timestamp conversion, text case, word and character counts, and JWT decoding. Everything runs locally. No input is sent anywhere or stored.

## Build

```bash
npm install
npm run build:extensions
```

This writes `claude-desktop/dist/`, `chrome/dist/` and `vscode/dist/`. The output is gitignored.

## Claude Desktop

1. Build, then zip the **contents** of `extension/claude-desktop/dist/` into `web-utils.mcpb`. You can also run `npx @anthropic-ai/mcpb pack extension/claude-desktop/dist web-utils.mcpb`.
2. In Claude Desktop, open **Settings → Extensions** and install `web-utils.mcpb`. You can also drag the file onto the window.

The manifest's tool list is generated from the tool registry during the build, so it always matches the server. Node.js 18 or later is required. Claude Desktop ships its own copy.

To try the server by hand:

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node extension/claude-desktop/dist/server/index.js
```

## Chrome

1. Build, then open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose `extension/chrome/dist/`.
3. Click the Web Utils button in the toolbar, pick a tool, fill in the form, and press **Run** (or `Ctrl+Enter`).

The popup builds its form from each tool's input schema, and it remembers the last tool you used. It requests no permissions.

## VS Code

1. Build, then package the extension: `cd extension/vscode && npx @vscode/vsce package`. Install the `.vsix` with **Extensions → … → Install from VSIX**.
2. **Editor commands:** select text, then right-click **Web Utils**, or use the Command Palette. The commands are Format JSON, Base64 Encode, Base64 Decode, Change Case, Insert UUID and Run Tool on Selection. With nothing selected, a command applies to the whole file. Multiple selections work.
3. **Agent mode:** the extension registers a **Web Utils** MCP server (VS Code 1.101 or later). The `webUtils.mcp.mode` setting chooses where it runs:
   - `local` (default) runs the bundled server with Node.js (`webUtils.mcp.nodePath`) and works offline.
   - `remote` uses the hosted endpoint at `https://webutils.site/mcp`.

## Icons

The project uses SVG artwork only. Chrome and the VS Code Marketplace accept only PNG icons, so these manifests leave the icon fields out. Chrome shows its default letter icon. The popup itself uses the SVG logo.
