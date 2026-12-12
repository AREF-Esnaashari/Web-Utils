// Runs vitest (npm test) from a working directory whose Windows drive letter is upper case.
//
// Some terminals (VS Code's among them) start Node in `c:\...`. Vitest then
// loads its runtime once as `file:///c:/...` and once as `C:/...`, the two
// copies don't share runner state, and every test file fails before it runs
// with "Cannot read properties of undefined (reading 'config')".
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const cwd = process.cwd();
if (process.platform === "win32" && /^[a-z]:/.test(cwd)) {
    process.chdir(cwd[0].toUpperCase() + cwd.slice(1));
}

const require = createRequire(path.join(process.cwd(), "package.json"));
const vitestBin = path.join(path.dirname(require.resolve("vitest/package.json")), "vitest.mjs");

const child = spawn(process.execPath, [vitestBin, ...process.argv.slice(2)], {
    stdio: "inherit",
    cwd: process.cwd(),
});
child.on("exit", (code, signal) => {
    process.exit(signal ? 1 : (code ?? 1));
});
