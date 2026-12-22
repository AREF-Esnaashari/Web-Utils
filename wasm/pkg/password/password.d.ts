/* tslint:disable */
/* eslint-disable */

export class PasswordBinding {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static check_if_leaked(password: string, file_content: string): boolean;
    static check_password_strength(password: string, hashes_per_second: number): StrengthResult;
    static generate_passphrase(words_str: string, num_words: number, separator: string): string;
    static generate_password(length: number, use_upper: boolean, use_lower: boolean, use_numbers: boolean, use_symbols: boolean): string;
}

export class StrengthResult {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    readonly entropy: number;
    readonly time_string: string;
    readonly time_to_crack_seconds: number;
    readonly warnings: string;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_passwordbinding_free: (a: number, b: number) => void;
    readonly __wbg_strengthresult_free: (a: number, b: number) => void;
    readonly passwordbinding_check_if_leaked: (a: number, b: number, c: number, d: number) => number;
    readonly passwordbinding_check_password_strength: (a: number, b: number, c: number) => number;
    readonly passwordbinding_generate_passphrase: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly passwordbinding_generate_password: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly strengthresult_entropy: (a: number) => number;
    readonly strengthresult_time_string: (a: number) => [number, number];
    readonly strengthresult_time_to_crack_seconds: (a: number) => number;
    readonly strengthresult_warnings: (a: number) => [number, number];
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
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
