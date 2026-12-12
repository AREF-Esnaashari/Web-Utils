/**
 * Lazy WASM loader. Safe on the window thread and in a Dedicated Worker:
 * wasm-bindgen resolves `wasm_bg.wasm` via `import.meta.url` and does not
 * touch the DOM.
 */
let wasmModule: typeof import("./pkg/wasm.js") | null = null;
let initPromise: Promise<typeof import("./pkg/wasm.js")> | null = null;

export async function getWasmModule() {
    if (wasmModule) return wasmModule;

    if (!initPromise) {
        initPromise = (async () => {
            const wasm = await import("./pkg/wasm.js");
            await wasm.default();
            return wasm;
        })();
    }

    try {
        wasmModule = await initPromise;
        return wasmModule;
    } catch (err) {
        initPromise = null;
        throw err;
    }
}

/** Test-only: drop the cached module so the next call loads again. */
export function resetWasmModule() {
    wasmModule = null;
    initPromise = null;
}
