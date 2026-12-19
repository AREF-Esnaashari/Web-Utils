// Runs vitest (npm test) from a working directory whose Windows drive letter is upper case.
//
// Some terminals (VS Code's among them) start Node in `c:\...`. Vitest then
// loads its runtime once as `file:///c:/...` and once as `C:/...`, the two
// copies don't share runner state, and every test file fails before it runs
// with "Cannot read properties of undefined (reading 'config')".
import path from "node:path";
import { startVitest } from "vitest/node";

const cwd = process.cwd();
if (process.platform === "win32" && /^[a-z]:/.test(cwd)) {
    process.chdir(cwd[0].toUpperCase() + cwd.slice(1));
}

const args = process.argv.slice(2);
const filters = args[0] === "run" ? args.slice(1) : args;

const vitest = await startVitest(
    "test",
    filters,
    {
        run: true,
        include: ["tests/unit/**/*.test.ts"],
        setupFiles: ["tests/unit/setup.ts"],
    },
    {
        resolve: {
            alias: {
                "@": path.resolve(process.cwd()),
            },
        },
    },
);

await vitest.close();
process.exitCode = process.exitCode || 0;
