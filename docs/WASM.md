# Rust / WebAssembly 🦀

The crate in `wasm/` is compiled with `wasm-pack` to `wasm/pkg/` and lazy-loaded only by tools that call `getWasmModule()` (`wasm/loader.ts`). The password generator, strength meter, hashes, leak check, and hash cracker use it. The module also initialises inside the password worker.

## When to use Rust/WASM

Adopt a WASM path only when a benchmark against TypeScript or a browser-native API shows a real win, and the work is a portable algorithm (no File, Canvas, MediaRecorder, Clipboard, or Web Crypto).

| Workload | Verdict | Evidence |
| :--- | :--- | :--- |
| Password brute-force / dictionary hashing | **Keep WASM** | Tight synchronous loop of small hashes. Web Crypto is async per digest and too slow for 10⁵–10⁶ guesses per batch. |
| Password generation & entropy | **Keep WASM** | Already in the crate; cheap either way. Do not duplicate it in TypeScript. |
| Image colour filters | **TypeScript in a worker** | Canvas 2D CSS filters need a canvas. Pixel kernels in `lib/image/ops.ts` are portable and good enough; a WASM port did not justify crate growth. |
| Image resize / rotate / crop | **Canvas 2D** (worker OffscreenCanvas when present, else pixel kernels) | Browser resampling beats a hand-rolled kernel for quality. |
| Video trim & export | **Main thread MediaRecorder** | `HTMLVideoElement` + `captureStream` are DOM APIs. |
| JSON / YAML / SQL parse | **Existing TypeScript libraries** | Not CPU-bound at typical paste sizes. |
| Compression / binary codecs | **Not adopted** | No product need; would add crate weight without a measured win. |

## JavaScript API

Stable entry points (see `wasm/pkg/wasm.d.ts`):

- `generate_password(length, upper, lower, numbers, symbols)`
- `generate_passphrase(wordlist, n, separator)`
- `check_password_strength(password, hashesPerSecond)` → `StrengthResult`
- `check_if_leaked(password, fileContent)`
- `compute_hash(algo, text)`
- `brute_force_batch(hashHex, algo, charset, startIdx, batchSize)` → `BruteForceResult`

Strings and numbers only. Binary buffers are not shared with JS; do not pass `File` or `ImageData` in. Errors from wasm-bindgen surface as thrown exceptions and are mapped to `WorkerExecutionError` in the worker.

Memory: wasm-bindgen copies strings across the boundary. Callers must not assume in-place mutation. The password worker owns its own module instance (separate from the window-thread generator).

## Build

Requires [Rust](https://rustup.rs/) and [`wasm-pack`](https://rustwasm.github.io/wasm-pack/installer/).

```bash
cd wasm
wasm-pack build --target web --out-dir pkg
```

`--target web` emits ESM plus `wasm_bg.wasm`, which both the window and Dedicated Workers load via `import.meta.url`. Commit the `pkg/` output so CI and static hosting do not need a Rust toolchain.

Edition, crate type (`cdylib`), and dependencies live in `wasm/Cargo.toml`. Do not enable `wasm-bindgen` features that touch `document` or `window` beyond the existing `getrandom` JS backend.

## CI

CI does **not** rebuild the crate. It typechecks and unit-tests the TypeScript loader and the cracker job (`tests/unit/password-crack.test.ts`) against a fake WASM object, so a Rust toolchain is not required on the runner. Rebuild `wasm/pkg` locally when `wasm/src` changes and include the generated files in the pull request.

## SQLite (`crates/sql`)

`crates/sql` wraps real SQLite through [rusqlite](https://crates.io/crates/rusqlite). On `wasm32-unknown-unknown`, `libsqlite3-sys` compiles SQLite via `sqlite-wasm-rs`, which brings its own small libc shim, so no WASI SDK is needed. The output lives in `wasm/pkg/sql/` and is loaded with `getSqlWasm()` from `wasm/loader.ts`. It is kept separate from `getWasmModule()` because the module is about 1 MB (460 KB gzipped) and only SQL tools need it.

```ts
const { SqlBinding } = await getSqlWasm();
const db = new SqlBinding(); // or SqlBinding.fromBytes(fileBytes)
const results = JSON.parse(db.exec("SELECT 1 AS one")); // [{ columns, rows, truncated }]
const bytes = db.export(); // .sqlite file
db.free();
```

Building it needs a clang with the WebAssembly backend. On Windows the MSYS2 clang lacks it, so point cc at the official LLVM build:

```bash
cd wasm/crates/sql
export CC_wasm32_unknown_unknown="C:/Program Files/LLVM/bin/clang.exe" AR_wasm32_unknown_unknown="C:/Program Files/LLVM/bin/llvm-ar.exe"
wasm-pack build --target web --release --out-dir ../../pkg/sql
rm ../../pkg/sql/.gitignore ../../pkg/sql/README.md
```

`wasm-opt` is turned off for this crate because it crashes on the SQLite bulk-memory code; the workspace `Cargo.toml` sets `opt-level = "z"` for `sql`, `rusqlite` and `sqlite-wasm-rs` instead. `tests/unit/sql-wasm.test.ts` loads the committed `sql_bg.wasm` to check the build.
