/* tslint:disable */
/* eslint-disable */

/**
 * AES-256 in CTR mode with a little-endian counter starting at 1, as WinZip AES (AE-2) requires.
 */
export function aesCtrLe(key: Uint8Array | number[], data: Uint8Array | number[]): Uint8Array;

/**
 * Argon2 hash as a PHC string. `variant` is "argon2id", "argon2i" or "argon2d".
 */
export function argon2Hash(password: string, salt: Uint8Array | number[], variant: string, memory_kib: number, iterations: number, parallelism: number, length: number): string;

export function argon2Verify(password: string, hash: string): boolean;

/**
 * bcrypt hash in `$2b$` form. `salt` must be 16 bytes; `cost` is 4 to 31.
 */
export function bcryptHash(password: string, cost: number, salt: Uint8Array | number[]): string;

export function bcryptVerify(password: string, hash: string): boolean;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly aesCtrLe: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly argon2Hash: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number) => [number, number, number, number];
    readonly argon2Verify: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly bcryptHash: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly bcryptVerify: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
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
