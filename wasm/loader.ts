/**
 * Lazy WASM loaders for each crate under `wasm/pkg/`. Safe on the window
 * thread and in a Dedicated Worker: each module resolves its own `*_bg.wasm`
 * via `import.meta.url` without touching the DOM.
 */
type PasswordWasm = typeof import("./pkg/password/password.js");
type HashWasm = typeof import("./pkg/hash/hash.js");
type BruteForceWasm = typeof import("./pkg/brute_force/brute_force.js");

export type WasmModule = {
    Password: PasswordWasm["PasswordBinding"];
    Hash: HashWasm["HashBinding"];
    BruteForce: BruteForceWasm["BruteForceBinding"];
};

function createLoader<T extends { default: () => Promise<unknown> }>(importer: () => Promise<T>) {
    let mod: T | null = null;
    let init: Promise<T> | null = null;
    return {
        async load(): Promise<T> {
            if (mod) return mod;
            if (!init) {
                init = (async () => {
                    const loaded = await importer();
                    await loaded.default();
                    return loaded;
                })();
            }
            try {
                mod = await init;
                return mod;
            } catch (err) {
                init = null;
                throw err;
            }
        },
        reset() {
            mod = null;
            init = null;
        },
    };
}

const passwordLoader = createLoader(() => import("./pkg/password/password.js"));
const hashLoader = createLoader(() => import("./pkg/hash/hash.js"));
const bruteForceLoader = createLoader(() => import("./pkg/brute_force/brute_force.js"));

export const getPasswordWasm = () => passwordLoader.load();
export const getHashWasm = () => hashLoader.load();
export const getBruteForceWasm = () => bruteForceLoader.load();

export async function getWasmModule(): Promise<WasmModule> {
    const [password, hash, bruteForce] = await Promise.all([
        getPasswordWasm(),
        getHashWasm(),
        getBruteForceWasm(),
    ]);
    return {
        Password: password.PasswordBinding,
        Hash: hash.HashBinding,
        BruteForce: bruteForce.BruteForceBinding,
    };
}

/**
 * SQLite from the Rust crate `crates/sql` (rusqlite). Kept out of
 * getWasmModule() because the module is about 1 MB and only SQL tools need it.
 * Usage: `const { SqlBinding } = await getSqlWasm(); const db = new SqlBinding();`
 */
const sqlLoader = createLoader(() => import("./pkg/sql/sql.js"));

export const getSqlWasm = () => sqlLoader.load();

/** bcrypt and Argon2 from the Rust crate `crates/kdf`. */
const kdfLoader = createLoader(() => import("./pkg/kdf/kdf.js"));

export const getKdfWasm = () => kdfLoader.load();

/** Test-only: drop cached modules so the next call loads again. */
export function resetWasmModule() {
    passwordLoader.reset();
    hashLoader.reset();
    bruteForceLoader.reset();
    sqlLoader.reset();
    kdfLoader.reset();
}
