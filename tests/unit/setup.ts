// Date helpers are easy to get right in UTC and wrong across a DST change,
// so run every test in a zone that has one.
process.env.TZ = "America/New_York";

// Polyfill missing node:util exports in Node 20
;(globalThis as unknown as Record<string, unknown>).parseEnv =
    (globalThis as unknown as Record<string, unknown>).parseEnv ||
    function (env: unknown): unknown {
        const result: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(env as Record<string, unknown>)) {
            if (!k.startsWith('_')) {
                result[k as string] = v;
            }
        }
        return result;
    };
;(globalThis as unknown as Record<string, unknown>).styleText =
    (globalThis as unknown as Record<string, unknown>).styleText ||
    function (...args: unknown[]): unknown {
        return args.join(' ');
    };