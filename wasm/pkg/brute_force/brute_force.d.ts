/* tslint:disable */
/* eslint-disable */

export class BruteForceBinding {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static brute_force_batch(target_hash_hex: string, algorithm: string, charset_str: string, start_idx: bigint, batch_size: number): BruteForceResult;
}

export class BruteForceResult {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    readonly password: string;
    checked: number;
    found: boolean;
}

export class HashBinding {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static compute_hash(algo: string, text: string): string;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_bruteforcebinding_free: (a: number, b: number) => void;
    readonly __wbg_bruteforceresult_free: (a: number, b: number) => void;
    readonly __wbg_get_bruteforceresult_checked: (a: number) => number;
    readonly __wbg_get_bruteforceresult_found: (a: number) => number;
    readonly __wbg_set_bruteforceresult_checked: (a: number, b: number) => void;
    readonly __wbg_set_bruteforceresult_found: (a: number, b: number) => void;
    readonly bruteforcebinding_brute_force_batch: (a: number, b: number, c: number, d: number, e: number, f: number, g: bigint, h: number) => number;
    readonly bruteforceresult_password: (a: number) => [number, number];
    readonly __wbg_hashbinding_free: (a: number, b: number) => void;
    readonly hashbinding_compute_hash: (a: number, b: number, c: number, d: number) => [number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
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
