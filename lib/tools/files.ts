import { runCatalogTool } from "@/lib/catalog-ops";

export function batchFileRename(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-file-rename", { files, fields, text });
}

export function batchImageProcessor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-image-processor", { files, fields, text });
}

export function bomRemover(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("bom-remover", { files, fields, text });
}

export function checksumFileTool(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("checksum-file-tool", { files, fields, text });
}

export function dummyFileGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("dummy-file-generator", { files, fields, text });
}

export function duplicateFileFinder(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("duplicate-file-finder", { files, fields, text });
}

export function emlViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("eml-viewer", { files, fields, text });
}

export function fileCompare(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("file-compare", { files, fields, text });
}

export function fileInspector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("file-inspector", { files, fields, text });
}

export function fileSplitterJoiner(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("file-splitter-joiner", { files, fields, text });
}

export function folderSizeAnalyzer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("folder-size-analyzer", { files, fields, text });
}

export function folderTreeGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("folder-tree-generator", { files, fields, text });
}

export function gzipTool(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gzip-tool", { files, fields, text });
}

export function hexViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("hex-viewer", { files, fields, text });
}

export function icsCalendarTool(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("ics-calendar-tool", { files, fields, text });
}

export function notebookViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("notebook-viewer", { files, fields, text });
}

export function lineEndingConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("line-ending-converter", { files, fields, text });
}

export function mimeTypeLookup(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("mime-type-lookup", { files, fields, text });
}

export function odtViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("odt-viewer", { files, fields, text });
}

export function encryptedZipCreator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("encrypted-zip-creator", { files, fields, text });
}

export function plistViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("plist-viewer", { files, fields, text });
}

export function textEncodingConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("text-encoding-converter", { files, fields, text });
}

export function vcfContactsConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("vcf-contacts-converter", { files, fields, text });
}

export function docxViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("docx-viewer", { files, fields, text });
}

export function zipBrowser(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("zip-browser", { files, fields, text });
}

export function fileTypeDetector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("file-type-detector", { files, fields, text });
}

export function folderOverview(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("folder-overview", { files, fields, text });
}

export function outlookMsgViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("outlook-msg-viewer", { files, fields, text });
}

