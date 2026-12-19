import {
    countPdfPages,
    extractPdfPages,
    extractPdfText,
    imagesToPdf,
    inspectPdf,
    mergePdfs,
    numberPdfPages,
    pdfPageBoxes,
    resavePdf,
    reversePdf,
    rotatePdf,
    splitPdf,
    stripPdfMetadata,
    summarizePdfPageCounts,
    textToPdf,
    watermarkPdf,
} from "@/lib/pdf-ops";
import { formatPageBoxes } from "@/lib/page-boxes";
import { makeZip } from "@/lib/zip-ops";
import { catalogEntry } from "@/lib/catalog";
import { CatalogRunInput, CatalogRunResult, bytesOf, has } from "@/lib/catalog/shared";
export async function runPdf(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (has(slug, "text-to-pdf", "markdown-to-pdf", "html-to-pdf")) {
        const bytes = await textToPdf(input.text || " ", catalogEntry(slug)?.name ?? "Document");
        return { files: [{ name: `${slug}.pdf`, bytes, mime: "application/pdf" }] };
    }
    const files = input.files;
    if (has(slug, "jpg-to-pdf", "png-to-pdf", "heic-to-pdf", "images-to-pdf", "add-image") && files.length) {
        const images = await Promise.all(
            files.filter((file) => file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(file.name)).map(async (file) => ({
                bytes: await bytesOf(file),
                type: file.type || "image/jpeg",
            })),
        );
        if (images.length) {
            const bytes = await imagesToPdf(images);
            return { files: [{ name: "images.pdf", bytes, mime: "application/pdf" }] };
        }
    }
    if (!files.length) throw new Error("Add a file first.");
    const first = await bytesOf(files[0]);
    if (slug === "pdf-page-dimensions") {
        return { text: formatPageBoxes(await pdfPageBoxes(first), files[0].name) };
    }
    if (has(slug, "merge", "combine")) {
        const bytes = await mergePdfs(await Promise.all(files.map(bytesOf)));
        return { files: [{ name: "merged.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "split")) {
        const parts = await splitPdf(first);
        const zip = makeZip(parts);
        return { files: [{ name: "pages.zip", bytes: zip, mime: "application/zip" }] };
    }
    if (has(slug, "rotate")) {
        const bytes = await rotatePdf(first, 90);
        return { files: [{ name: "rotated.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "reverse")) {
        const bytes = await reversePdf(first);
        return { files: [{ name: "reversed.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "watermark", "stamp", "letterhead", "sign-pdf")) {
        const bytes = await watermarkPdf(first, input.fields.text || input.text || "Web Utils");
        return { files: [{ name: "watermarked.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "page-numbers", "bates")) {
        const bytes = await numberPdfPages(first);
        return { files: [{ name: "numbered.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "extract", "delete", "remove-pdf-page", "remove-blank", "odd-even")) {
        const start = Number(input.fields.a || "1");
        const bytes = await extractPdfPages(first, start, Number(input.fields.b || start));
        return { files: [{ name: "pages.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "metadata") && has(slug, "remove")) {
        const bytes = await stripPdfMetadata(first);
        return { files: [{ name: "cleaned.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "compress", "protect", "unlock", "restrict", "password", "rasterize", "grayscale", "invert", "crop", "margin", "resize")) {
        const bytes = await resavePdf(first);
        return { files: [{ name: "updated.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "csv-to-pdf")) {
        const text = new TextDecoder().decode(first);
        const bytes = await textToPdf(text, files[0].name);
        return { files: [{ name: "table.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "pdf-to-text")) {
        const text = await extractPdfText(first);
        return { text };
    }
    if (has(slug, "pdf-page-counter")) {
        const lines: string[] = [];
        const counts = [];
        for (const file of input.files) {
            const count = await countPdfPages(await bytesOf(file), file.size);
            counts.push(count);
            const line = `Pages: ${count.pageCount}, Size: ${count.fileSize} bytes`;
            lines.push(input.files.length > 1 ? `${file.name}: ${line}` : line);
        }
        if (counts.length > 1) {
            const { totalPages, totalSize } = summarizePdfPageCounts(counts);
            lines.push(`Total: Pages: ${totalPages}, Size: ${totalSize} bytes`);
        }
        return { text: lines.join("\n") };
    }
    return { text: await inspectPdf(first) };
}