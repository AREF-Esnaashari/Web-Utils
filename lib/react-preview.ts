// Live preview for the React JSX/TSX tool. The pasted component is compiled
// here with Babel, then run inside a sandboxed srcdoc frame (see
// preview-document.ts): React and any imported npm packages load from esm.sh
// through an import map, and Tailwind classes work through the Tailwind CDN.

const REACT_VERSION = "19.2.3";
const ESM_CDN = "https://esm.sh";

/** Modules every preview needs, pinned so the frame has exactly one React. */
const BASE_IMPORTS: Record<string, string> = {
    react: `${ESM_CDN}/react@${REACT_VERSION}`,
    "react/jsx-runtime": `${ESM_CDN}/react@${REACT_VERSION}/jsx-runtime`,
    "react/jsx-dev-runtime": `${ESM_CDN}/react@${REACT_VERSION}/jsx-dev-runtime`,
    "react-dom": `${ESM_CDN}/react-dom@${REACT_VERSION}?external=react`,
    "react-dom/client": `${ESM_CDN}/react-dom@${REACT_VERSION}/client?external=react`,
};

/** An empty module, so `import "./styles.css"` and the like do not break the preview. */
const EMPTY_MODULE = "data:text/javascript,export default {};";

const TAILWIND_JS = '<script src="https://cdn.tailwindcss.com"></script>';

type BabelLike = {
    transform: (code: string, options: Record<string, unknown>) => { code?: string | null };
};

let babelPromise: Promise<BabelLike> | null = null;

function loadBabel(): Promise<BabelLike> {
    babelPromise ??= import("@babel/standalone").then((mod) => {
        const m = mod as unknown as Partial<BabelLike> & { default?: BabelLike };
        return m.transform ? (m as BabelLike) : (m.default as BabelLike);
    });
    return babelPromise;
}

/** Compiles TSX/JSX into a plain ES module that imports React's automatic JSX runtime. */
export async function compileReactSource(source: string): Promise<string> {
    const babel = await loadBabel();
    const result = babel.transform(source, {
        filename: "Component.tsx",
        presets: [
            ["typescript", { isTSX: true, allExtensions: true, onlyRemoveTypeImports: false }],
            ["react", { runtime: "automatic" }],
        ],
        sourceType: "module",
    });
    return result.code ?? "";
}

/** Every module specifier the compiled code imports or re-exports. */
export function collectImportSpecifiers(code: string): string[] {
    const found = new Set<string>();
    const patterns = [
        /\b(?:import|export)\s[^'"`;]*?\bfrom\s*(['"])([^'"]+)\1/g,
        /\bimport\s*(['"])([^'"]+)\1/g,
        /\bimport\s*\(\s*(['"])([^'"]+)\1\s*\)/g,
    ];
    for (const pattern of patterns) {
        for (const match of code.matchAll(pattern)) found.add(match[2]);
    }
    return [...found];
}

function isBareSpecifier(specifier: string): boolean {
    return !/^(?:\.{1,2}\/|\/|[a-z][a-z0-9+.-]*:)/i.test(specifier);
}

/** Import map for the frame: pinned React, esm.sh for other npm packages, stylesheets stubbed out. */
export function buildImportMap(specifiers: string[]): Record<string, string> {
    const imports: Record<string, string> = { ...BASE_IMPORTS };
    for (const specifier of specifiers) {
        if (imports[specifier]) continue;
        if (/\.(?:css|scss|sass|less)$/i.test(specifier)) imports[specifier] = EMPTY_MODULE;
        else if (isBareSpecifier(specifier)) imports[specifier] = `${ESM_CDN}/${specifier}?external=react,react-dom`;
    }
    return imports;
}

/** JSON that is safe inside a <script> element. */
function scriptJson(value: unknown): string {
    return JSON.stringify(value)
        .replace(/</g, "\\u003c")
        .replace(/>/g, "\\u003e")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029");
}

// Runs in the frame. Loads the compiled component as a module and renders its
// default export (or the first exported function) into #root. Any failure,
// at load or while rendering, replaces the preview with the error message.
const RUNTIME = `
const root = document.getElementById("root");
function showError(error) {
  const message = error instanceof Error ? error.message : String(error);
  root.replaceChildren();
  const box = document.createElement("pre");
  box.className = "wu-error";
  box.textContent = message;
  root.append(box);
}
window.addEventListener("error", (event) => showError(event.error || event.message));
window.addEventListener("unhandledrejection", (event) => showError(event.reason));
const payload = JSON.parse(document.getElementById("wu-payload").textContent);
if (payload.error) {
  showError(payload.error);
} else {
  try {
    const url = URL.createObjectURL(new Blob([payload.code], { type: "text/javascript" }));
    const mod = await import(url);
    const Component = typeof mod.default === "function"
      ? mod.default
      : Object.values(mod).find((value) => typeof value === "function");
    if (!Component) throw new Error("Nothing to render: export a React component, e.g. export default function App() { ... }");
    const React = await import("react");
    const { createRoot } = await import("react-dom/client");
    root.replaceChildren();
    createRoot(root, { onUncaughtError: showError }).render(React.createElement(Component));
  } catch (error) {
    showError(error);
  }
}
`;

/** The frame document for a compiled component, or for a compile error. */
export function buildReactPreviewDocument(result: { code: string } | { error: string }): string {
    const imports = "code" in result ? buildImportMap(collectImportSpecifiers(result.code)) : BASE_IMPORTS;
    const payload = "code" in result ? { code: result.code } : { error: result.error };
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script type="importmap">${scriptJson({ imports })}</script>
${TAILWIND_JS}
<style>
html, body { margin: 0; padding: 0; min-height: 100%; }
body { font-family: ui-sans-serif, system-ui, sans-serif; }
.wu-status { padding: 1.5rem; color: #71717a; font-size: 14px; }
.wu-error { margin: 1rem; padding: 1rem; border: 1px solid #fca5a5; border-radius: 0.5rem; background: #fef2f2; color: #b91c1c; font: 13px/1.5 ui-monospace, monospace; white-space: pre-wrap; word-break: break-word; }
</style>
</head>
<body>
<div id="root"><p class="wu-status">Rendering preview…</p></div>
<script type="application/json" id="wu-payload">${scriptJson(payload)}</script>
<script type="module">${RUNTIME}</script>
</body>
</html>`;
}
