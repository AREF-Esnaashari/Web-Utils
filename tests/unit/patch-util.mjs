// Patch node:util styleText for Node 20 compatibility
// This must run BEFORE vitest/rolldown evaluates its imports
const util = globalThis.require ? globalThis.require('node:util') : null;
if (util && !util.styleText) {
    // @ts-expect-error - adding polyfill
    util.styleText = (value, options) => {
        if (options && options === 'highlight') {
            return '\x1b[32m' + String(value) + '\x1b[0m';
        }
        return String(value);
    };
}
// Also patch the internal rolldown might use
globalThis.TextEncoder = globalThis.TextEncoder || function TextEncoder() {};
globalThis.TextDecoder = globalThis.TextDecoder || function TextDecoder() {};

export default function patchNodeUtilPolyfill() {}
