"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { docxBytesToMarkdown, markdownFileName } from "@/lib/docx-markdown";

const DOCX_ACCEPT = ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

async function convert(files: File[]) {
    const file = files[0];
    if (!file) throw new Error("Choose a .docx file to convert.");
    if (!/\.docx$/i.test(file.name)) throw new Error("Choose a Word .docx file (older .doc files are not supported).");
    const markdown = docxBytesToMarkdown(new Uint8Array(await file.arrayBuffer()));
    return {
        text: markdown,
        files: [{ name: markdownFileName(file.name), bytes: new TextEncoder().encode(markdown), mime: "text/markdown" }],
    };
}

export function DocxToMarkdownPage() {
    return (
        <FileTool
            name="DOCX To Markdown"
            description="Convert a Word .docx file to Markdown: headings, bold, italic, links, lists and tables. The file stays on this device."
            accept={DOCX_ACCEPT}
            multiple={false}
            runTool={(files) => convert(files)}
        />
    );
}
