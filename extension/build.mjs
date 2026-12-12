// Builds the three Web Utils extensions from the shared tool code in
// lib/mcp/server.ts:  npm run build:extensions
//   extension/claude-desktop/dist/   Claude Desktop MCP bundle (zip it as .mcpb)
//   extension/chrome/dist/           unpacked Chrome extension (Load unpacked)
//   extension/vscode/dist/           VS Code extension (package with vsce)
import { build } from "rolldown";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ext = dirname(fileURLToPath(import.meta.url));
const root = join(ext, "..");
const alias = { "@": root };

async function bundle(input, file, { platform, format, external = [] }) {
    await build({
        input,
        platform,
        external,
        resolve: { alias },
        output: { file, format, minify: true, codeSplitting: false },
        logLevel: "warn",
    });
}

// ---------------------------------------------------------------- Claude Desktop
const cd = join(ext, "claude-desktop");
await rm(join(cd, "dist"), { recursive: true, force: true });
await bundle(join(ext, "shared/stdio-server.ts"), join(cd, "dist/server/index.js"), { platform: "node", format: "esm" });
// The manifest lists the tools; take them from the registry so they never drift.
const tools = await listTools();
const manifest = JSON.parse(await readFile(join(cd, "manifest.template.json"), "utf8"));
manifest.tools = tools.map(({ name, description }) => ({ name, description }));
await writeFile(join(cd, "dist/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
await writeFile(join(cd, "dist/server/package.json"), JSON.stringify({ type: "module" }) + "\n");

// ---------------------------------------------------------------- Chrome
const ch = join(ext, "chrome");
await rm(join(ch, "dist"), { recursive: true, force: true });
await mkdir(join(ch, "dist"), { recursive: true });
await bundle(join(ch, "src/popup.ts"), join(ch, "dist/popup.js"), { platform: "browser", format: "iife" });
for (const f of ["manifest.json", "popup.html", "popup.css"]) await cp(join(ch, f), join(ch, "dist", f));

// ---------------------------------------------------------------- VS Code
const vs = join(ext, "vscode");
await rm(join(vs, "dist"), { recursive: true, force: true });
await bundle(join(vs, "src/extension.ts"), join(vs, "dist/extension.js"), { platform: "node", format: "cjs", external: ["vscode"] });
await bundle(join(ext, "shared/stdio-server.ts"), join(vs, "dist/server.mjs"), { platform: "node", format: "esm" });

console.log(`Built ${tools.length} tools into claude-desktop/dist, chrome/dist and vscode/dist.`);

// Starting the stdio bundle would block on stdin, so list the tools from a
// separate bundle of the registry instead.
async function listTools() {
    const tmp = join(ext, ".tools.tmp.mjs");
    await bundle(join(root, "lib/mcp/server.ts"), tmp, { platform: "node", format: "esm" });
    try {
        return (await import(pathToFileURL(tmp).href)).TOOLS;
    } finally {
        await rm(tmp, { force: true });
    }
}
