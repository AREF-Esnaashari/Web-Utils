"use client";

import { TextExtractorTool, type ExtractorToggle } from "@/components/tool-kit/text-extractor-tool";
import { extractUrlsFromText } from "@/lib/extract-urls";

const TOGGLES: ExtractorToggle[] = [
    { id: "www", label: "Include www. links without http", defaultValue: true },
    { id: "stripQuery", label: "Remove query strings and #fragments", defaultValue: false },
    { id: "hostsOnly", label: "Domains only", defaultValue: false },
];

export function ExtractUrlsPage() {
    return (
        <TextExtractorTool
            name="Extract URLs"
            description="Pull every link out of pasted text, HTML or Markdown, remove duplicates and copy or download the list. Nothing leaves this tab."
            noun={["URL", "URLs"]}
            placeholder={"Paste text containing links, for example:\nRead https://example.com/docs and www.example.org/blog."}
            filename="extract-urls.txt"
            toggles={TOGGLES}
            sortLabels={{ asc: "A to Z", desc: "Z to A" }}
            extract={extractUrlsFromText}
        />
    );
}
