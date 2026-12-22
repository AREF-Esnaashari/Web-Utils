// Copies the Tesseract OCR worker, WASM core and English model from node_modules into
// public/ocr so the OCR tools are served from this site and never fetch from a CDN.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dest = join(root, "public", "ocr");
const files = [
    ["node_modules/tesseract.js/dist/worker.min.js", "worker.min.js"],
    ["node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm.js", "tesseract-core-simd-lstm.wasm.js"],
    ["node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz", "eng.traineddata.gz"],
];
mkdirSync(dest, { recursive: true });
for (const [from, to] of files) {
    const src = join(root, from);
    if (!existsSync(src)) {
        console.error(`OCR asset missing: ${from}. Run npm install.`);
        process.exit(1);
    }
    copyFileSync(src, join(dest, to));
}
console.log(`Copied ${files.length} OCR assets to public/ocr`);
