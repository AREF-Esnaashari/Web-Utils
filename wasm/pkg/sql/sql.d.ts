/* tslint:disable */
/* eslint-disable */

export class SqlBinding {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Runs one or more SQL statements and returns a JSON array of results.
     */
    exec(sql: string): string;
    /**
     * Serialises the database to the bytes of a `.sqlite` file.
     */
    export(): Uint8Array;
    /**
     * Opens a copy of an existing SQLite database file.
     */
    static fromBytes(bytes: Uint8Array | number[]): SqlBinding;
    /**
     * Opens an empty in-memory database.
     */
    constructor();
    /**
     * Returns a JSON array of tables and views with their columns.
     */
    schema(): string;
    /**
     * The SQLite library version, e.g. "3.50.4".
     */
    static version(): string;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_sqlbinding_free: (a: number, b: number) => void;
    readonly sqlbinding_exec: (a: number, b: number, c: number) => [number, number, number, number];
    readonly sqlbinding_export: (a: number) => [number, number, number, number];
    readonly sqlbinding_fromBytes: (a: number, b: number) => [number, number, number];
    readonly sqlbinding_new: () => [number, number, number];
    readonly sqlbinding_schema: (a: number) => [number, number, number, number];
    readonly sqlbinding_version: () => [number, number];
    readonly rust_sqlite_wasm_abort: () => void;
    readonly rust_sqlite_wasm_assert_fail: (a: number, b: number, c: number, d: number) => void;
    readonly rust_sqlite_wasm_calloc: (a: number, b: number) => number;
    readonly rust_sqlite_wasm_free: (a: number) => void;
    readonly rust_sqlite_wasm_getentropy: (a: number, b: number) => number;
    readonly rust_sqlite_wasm_localtime: (a: number) => number;
    readonly rust_sqlite_wasm_malloc: (a: number) => number;
    readonly rust_sqlite_wasm_realloc: (a: number, b: number) => number;
    readonly sqlite3_os_end: () => number;
    readonly sqlite3_os_init: () => number;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
