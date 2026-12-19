import { extractZip, makeZip } from "@/lib/zip-ops";
import { CatalogRunInput, CatalogRunResult, bytesOf, has } from "@/lib/catalog/shared";
export async function runFiles(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (!input.files.length) throw new Error("Add a file first.");
    if (has(slug, "zip-maker", "encrypted-zip")) {
        const zip = makeZip(await Promise.all(input.files.map(async (file) => ({ name: file.name, bytes: await bytesOf(file) }))));
        return { files: [{ name: "archive.zip", bytes: zip, mime: "application/zip" }] };
    }
    if (has(slug, "zip-extractor", "zip-browser", "gzip")) {
        const zip = input.files.find((file) => /\.zip$/i.test(file.name) || file.type.includes("zip"));
        if (!zip) throw new Error("Add a zip file.");
        const parts = extractZip(await bytesOf(zip));
        return {
            text: parts.map((part) => `${part.name} (${part.bytes.byteLength} bytes)`).join("\n"),
            files: [{ name: "extracted.zip", bytes: makeZip(parts), mime: "application/zip" }],
        };
    }
    const file = input.files[0];
    const bytes = await bytesOf(file);
    if (has(slug, "checksum", "hash")) {
        const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
        const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
        return { text: `SHA-256\n${hex}\n${file.name}\n${file.size} bytes` };
    }
    if (has(slug, "hex-viewer")) {
        const slice = bytes.slice(0, 512);
        const hex = [...slice].map((byte) => byte.toString(16).padStart(2, "0")).join(" ");
        return { text: hex };
    }
    return { text: [`Name: ${file.name}`, `Type: ${file.type || "unknown"}`, `Size: ${file.size} bytes`].join("\n") };
}