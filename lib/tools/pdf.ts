import { runCatalogTool } from "@/lib/catalog-ops";

export function addImageToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-image-to-pdf", { files, fields, text });
}

export function pdfHeaderFooter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-header-footer", { files, fields, text });
}

export function addPdfPageNumbers(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-pdf-page-numbers", { files, fields, text });
}

export function addPdfMargins(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-pdf-margins", { files, fields, text });
}

export function combinePdfAndImages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("combine-pdf-and-images", { files, fields, text });
}

export function comparePdfs(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("compare-pdfs", { files, fields, text });
}

export function compressPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("compress-pdf", { files, fields, text });
}

export function compressPdfToSize(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("compress-pdf-to-size", { files, fields, text });
}

export function cropPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("crop-pdf", { files, fields, text });
}

export function deletePdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("delete-pdf-pages", { files, fields, text });
}

export function duplicatePdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("duplicate-pdf-pages", { files, fields, text });
}

export function pdfEditor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-editor", { files, fields, text });
}

export function extractPdfImages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("extract-pdf-images", { files, fields, text });
}

export function extractPdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("extract-pdf-pages", { files, fields, text });
}

export function fillPdfForm(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("fill-pdf-form", { files, fields, text });
}

export function grayscalePdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("grayscale-pdf", { files, fields, text });
}

export function insertBlankPdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("insert-blank-pdf-pages", { files, fields, text });
}

export function interleavePdfScans(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("interleave-pdf-scans", { files, fields, text });
}

export function invertPdfColors(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("invert-pdf-colors", { files, fields, text });
}

export function pdfScanEffect(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-scan-effect", { files, fields, text });
}

export function pdfAccessibilityChecker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-accessibility-checker", { files, fields, text });
}

export function pdfAttachmentExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-attachment-extractor", { files, fields, text });
}

export function pdfBatesNumbering(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-bates-numbering", { files, fields, text });
}

export function pdfBooklet(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-booklet", { files, fields, text });
}

export function pdfBookmarksEditor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-bookmarks-editor", { files, fields, text });
}

export function pdfAnnotationsExporter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-annotations-exporter", { files, fields, text });
}

export function pdfDateStamp(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-date-stamp", { files, fields, text });
}

export function pdfFormFieldsInspector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-form-fields-inspector", { files, fields, text });
}

export function pdfLetterheadOverlay(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-letterhead-overlay", { files, fields, text });
}

export function pdfLinkExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-link-extractor", { files, fields, text });
}

export function pdfMetadataEditor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-metadata-editor", { files, fields, text });
}

export function pdfNUp(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-n-up", { files, fields, text });
}

export function pdfPageCounter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-page-counter", { files, fields, text });
}

export function pdfPageDimensions(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-page-dimensions", { files, fields, text });
}

export function pdfPageOrganizer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-page-organizer", { files, fields, text });
}

export function pdfSizeAnalyzer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-size-analyzer", { files, fields, text });
}

export function pdfStructureInspector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-structure-inspector", { files, fields, text });
}

export function pdfTableExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-table-extractor", { files, fields, text });
}

export function pdfToEpub(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-epub", { files, fields, text });
}

export function pdfToHtml(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-html", { files, fields, text });
}

export function pdfToImages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-images", { files, fields, text });
}

export function pdfToLongImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-long-image", { files, fields, text });
}

export function pdfToMarkdown(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-markdown", { files, fields, text });
}

export function pdfToPptx(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-pptx", { files, fields, text });
}

export function pdfToText(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-text", { files, fields, text });
}

export function pdfToWebp(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-webp", { files, fields, text });
}

export function pdfToDocx(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-docx", { files, fields, text });
}

export function pdfWordCounter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-word-counter", { files, fields, text });
}

export function pptxToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pptx-to-pdf", { files, fields, text });
}

export function rasterizePdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("rasterize-pdf", { files, fields, text });
}

export function readPdfAloud(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("read-pdf-aloud", { files, fields, text });
}

export function redactPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("redact-pdf", { files, fields, text });
}

export function removeBlankPdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("remove-blank-pdf-pages", { files, fields, text });
}

export function removePdfMetadata(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("remove-pdf-metadata", { files, fields, text });
}

export function reorderPdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("reorder-pdf-pages", { files, fields, text });
}

export function resizePdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("resize-pdf-pages", { files, fields, text });
}

export function searchMultiplePdfs(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("search-multiple-pdfs", { files, fields, text });
}

export function splitPdfByBookmarks(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("split-pdf-by-bookmarks", { files, fields, text });
}

export function splitPdfBySize(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("split-pdf-by-size", { files, fields, text });
}

export function splitPdfSpreads(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("split-pdf-spreads", { files, fields, text });
}

export function textToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("text-to-pdf", { files, fields, text });
}

export function watermarkPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("watermark-pdf", { files, fields, text });
}

export function docxToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("docx-to-pdf", { files, fields, text });
}

export function csvToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("csv-to-pdf", { files, fields, text });
}

export function extractOddEvenPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("extract-odd-even-pages", { files, fields, text });
}

export function heicToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("heic-to-pdf", { files, fields, text });
}

export function htmlToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("html-to-pdf", { files, fields, text });
}

export function jpgToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("jpg-to-pdf", { files, fields, text });
}

export function markdownToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("markdown-to-pdf", { files, fields, text });
}

export function pdfColorSpaceInspector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-color-space-inspector", { files, fields, text });
}

export function pdfFontInspector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-font-inspector", { files, fields, text });
}

export function pdfToCsv(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-csv", { files, fields, text });
}

export function pdfToJpg(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-jpg", { files, fields, text });
}

export function pdfToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-to-png", { files, fields, text });
}

export function pdfVersionChecker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pdf-version-checker", { files, fields, text });
}

export function pngToPdf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("png-to-pdf", { files, fields, text });
}

export function removePdfPageRanges(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("remove-pdf-page-ranges", { files, fields, text });
}

export function resizePdfToA4(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("resize-pdf-to-a4", { files, fields, text });
}

export function resizePdfToLetter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("resize-pdf-to-letter", { files, fields, text });
}

export function reversePdfPages(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("reverse-pdf-pages", { files, fields, text });
}

