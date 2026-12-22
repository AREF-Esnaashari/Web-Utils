import { describe, expect, it } from "vitest";
import { TOOLS, sortToolsByAccess } from "@/lib/constants/tools";
import { PREVIEWABLE_FORMATS } from "@/lib/constants/formats";

/**
 * Every sidebar tool must have a unit test (or, for UI-only tools, an e2e spec).
 * Add a row here when you add a tool — this file is the checklist for issue #29.
 */
const UNIT_TEST_FOR_TOOL: Record<string, string> = {
    "draw-tool": "tests/e2e/smoke.spec.ts",
    editor: "tests/unit/copy-as-code.test.ts",
    "catalog-http-headers-reference": "tests/unit/http-headers-reference.test.ts",
    "epoch-converter": "tests/unit/time-utils.test.ts",
    "password-tool": "tests/unit/password-crack.test.ts",
    "uuid-generator": "tests/unit/mcp-server.test.ts",
    "dummy-file": "tests/unit/dummy.test.ts",
    "sql-visualizer": "tests/unit/sql-visu.test.ts",
    "code-video": "tests/unit/code-video.test.ts",
    "uml-editor": "tests/unit/uml.test.ts",
    "circuit-simulator": "tests/unit/circuit-analog.test.ts",
    "code-visualizer": "tests/unit/code-visualizer.test.ts",
    "video-editor": "tests/unit/video-editor.test.ts",
    "image-editor": "tests/unit/image-ops.test.ts",
    "qr-code-generator": "tests/unit/qr-code.test.ts",
    "api-client": "tests/unit/api-client.test.ts",
    "digital-signature": "tests/unit/digital-signature.test.ts",
    "ai-image-checker": "tests/unit/ai-provenance.test.ts",
    "image-color-blindness-preview": "tests/unit/image-color-blindness-preview.test.ts",
    "system-design": "tests/unit/system-design.test.ts",
    "barcode-scanner": "tests/unit/barcode-scanner.test.ts",
    "catalog-merge-pdf": "tests/unit/pdf-ops.test.ts",
    "catalog-split-pdf": "tests/unit/pdf-ops.test.ts",
    "catalog-rotate-pdf": "tests/unit/pdf-ops.test.ts",
    "catalog-images-to-pdf": "tests/unit/pdf-ops.test.ts",
    "catalog-word-counter": "tests/unit/text-ops.test.ts",
    "catalog-case-converter": "tests/unit/text-ops.test.ts",
    "catalog-base64": "tests/unit/encoding-ops.test.ts",
    "catalog-hash-generator": "tests/unit/encoding-ops.test.ts",
    "catalog-url-encoder": "tests/unit/encoding-ops.test.ts",
    "catalog-html-formatter": "tests/unit/html-formatter.test.ts",
    "catalog-zip-maker": "tests/unit/zip-ops.test.ts",
    "catalog-zip-extractor": "tests/unit/zip-ops.test.ts",
    "catalog-csv-to-xlsx": "tests/unit/xlsx-ops.test.ts",
    "catalog-xlsx-to-csv": "tests/unit/xlsx-ops.test.ts",
    "catalog-excel-viewer": "tests/unit/xlsx-ops.test.ts",
    "catalog-excel-to-pdf": "tests/unit/pdf-ops.test.ts",
    "catalog-image-color-picker": "tests/unit/image-color-picker.test.ts",
    "catalog-time-card-calculator": "tests/unit/time-card-calculator.test.ts",
    "catalog-cursive-text-generator": "tests/unit/cursive-text.test.ts",
    "catalog-facebook-cover-image": "tests/unit/facebook-cover-image.test.ts",
    "catalog-totp-generator": "tests/unit/totp.test.ts",
    "catalog-screen-recorder": "tests/unit/screen-recorder.test.ts",
    "catalog-ip-range-to-cidr": "tests/unit/ip-range-to-cidr.test.ts",
    "catalog-classical-ciphers": "tests/unit/classical-ciphers.test.ts",
    "unit-converter": "tests/unit/unit-converter.test.ts",

    "catalog-sprite-sheet-generator": "tests/unit/sprite-sheet-generator.test.ts",

    "catalog-halftone-effect": "tests/unit/halftone-ops.test.ts",

    "catalog-tap-tempo": "tests/unit/tap-tempo.test.ts",

    "catalog-git-command-reference": "tests/unit/git-command-reference.test.ts",

    "catalog-stopwatch": "tests/unit/stopwatch.test.ts",

    "catalog-html-validator": "tests/unit/html-validator.test.ts",

    "time-calculator": "tests/unit/time-calculator.test.ts",
    "catalog-pdf-page-counter": "tests/unit/pdf-page-counter.test.ts",
    "catalog-gitignore-generator": "tests/unit/gitignore.test.ts",
    "catalog-html-entity-encoder": "tests/unit/html-entities.test.ts",
    "catalog-ascii-table": "tests/unit/ascii-table.test.ts",
    "catalog-bold-text-generator": "tests/unit/bold-text.test.ts",
    "catalog-robots-txt-generator": "tests/unit/robots-txt.test.ts",
    "catalog-code-to-image": "tests/unit/code-to-image.test.ts",
    "catalog-graphql-formatter": "tests/unit/graphql-formatter.test.ts",
    "catalog-video-to-mp3": "tests/unit/video-to-mp3.test.ts",
    "catalog-youtube-chapters-formatter": "tests/unit/youtube-chapters-formatter.test.ts",
    "catalog-social-character-counter": "tests/unit/social-character-counter.test.ts",
    "catalog-thread-splitter": "tests/unit/thread-splitter.test.ts",
    "catalog-url-parser": "tests/unit/url-parser.test.ts",
    "catalog-subtitle-converter": "tests/unit/subtitle-converter.test.ts",
    "catalog-barcode-generator": "tests/unit/barcode-generator.test.ts",
    "catalog-secret-key-generator": "tests/unit/secret-key-generator.test.ts",
    "catalog-wifi-qr-code": "tests/unit/wifi-qr-code.test.ts",
    "catalog-qr-code-scanner": "tests/unit/qr-scanner.test.ts",
    "catalog-passphrase-generator": "tests/unit/passphrase-generator.test.ts",
    "catalog-password-strength-checker": "tests/unit/password-strength-checker.test.ts",
    "catalog-password-generator": "tests/unit/password-generator.test.ts",
    "catalog-pin-generator": "tests/unit/pin-generator.test.ts",
    "catalog-encrypt-file": "tests/unit/encrypt-file.test.ts",
    "catalog-decrypt-file": "tests/unit/decrypt-file.test.ts",
    "catalog-mic-camera-test": "tests/unit/mic-camera-test.test.ts",
    "catalog-webcam-photo": "tests/unit/webcam-photo.test.ts",
    "catalog-voice-recorder": "tests/unit/voice-recorder.test.ts",
    "catalog-webcam-recorder": "tests/unit/webcam-recorder.test.ts",
};

const FORMAT_TEST: Record<string, string> = {
    html: "tests/unit/preview-document.test.ts",
    json: "tests/unit/json-parser.test.ts",
    yaml: "tests/unit/convert.test.ts",
    react: "tests/unit/format-code.test.ts",
    markdown: "tests/unit/format-code.test.ts",
    xml: "tests/unit/xml.test.ts",
    svg: "tests/unit/preview-document.test.ts",
    csv: "tests/unit/csv.test.ts",
    "android-xml": "tests/unit/xml.test.ts",
};

describe("tool test coverage", () => {
    it("lists a test file for every registered tool", () => {
        const missing: string[] = [];
        for (const tool of TOOLS) {
            if (tool.status !== "Available") continue;
            if (tool.id.startsWith("catalog-")) continue;
            if (tool.id.startsWith("format-")) {
                const format = tool.id.slice("format-".length);
                if (!FORMAT_TEST[format]) missing.push(tool.id);
                continue;
            }
            if (!UNIT_TEST_FOR_TOOL[tool.id]) missing.push(tool.id);
        }
        expect(missing, `add a test and list it in tools-coverage.test.ts: ${missing.join(", ")}`).toEqual([]);
    });

    it("lists ready tools before coming soon", () => {
        const sorted = sortToolsByAccess(TOOLS);
        const firstSoon = sorted.findIndex((tool) => tool.status !== "Available");
        const lastReady = sorted.findLastIndex((tool) => tool.status === "Available");
        if (firstSoon === -1) {
            expect(sorted.every((tool) => tool.status === "Available")).toBe(true);
            return;
        }
        expect(lastReady).toBeGreaterThan(-1);
        expect(lastReady).toBeLessThan(firstSoon);
    });

    it("lists a test file for every previewable format", () => {
        for (const format of PREVIEWABLE_FORMATS) {
            expect(FORMAT_TEST[format], format).toBeTruthy();
        }
    });
});
