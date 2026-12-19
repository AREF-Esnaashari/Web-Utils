"use client";

import { useCallback, useState } from "react";
import { Check, Copy, FileText, Hash } from "lucide-react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { Button } from "@/components/ui/button";
import { ToolFrame } from "@/components/tool-kit/frame";
import { formatBytes } from "@/lib/files";
import type { PdfPageCount } from "@/lib/pdf-ops";

interface CountedPdf extends PdfPageCount {
    name: string;
}

interface FailedPdf {
    name: string;
    message: string;
}

function isPdfFile(file: File): boolean {
    return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
}

export function PdfPageCounterPage() {
    const [results, setResults] = useState<CountedPdf[]>([]);
    const [failures, setFailures] = useState<FailedPdf[]>([]);
    const [busy, setBusy] = useState(false);
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState<string | null>(null);

    const countFiles = useCallback(async (files: File[]) => {
        setCopied(false);
        setCopyError(null);
        setResults([]);
        setFailures([]);
        const pdfs = files.filter(isPdfFile);
        const skipped = files.filter((file) => !isPdfFile(file));
        const nextFailures: FailedPdf[] = skipped.map((file) => ({
            name: file.name,
            message: "Not a PDF file. Choose a .pdf file to count its pages.",
        }));
        if (pdfs.length === 0) {
            setFailures(nextFailures);
            return;
        }
        setBusy(true);
        try {
            const { countPdfPages } = await import("@/lib/pdf-ops");
            const counted: CountedPdf[] = [];
            for (const file of pdfs) {
                try {
                    if (file.size === 0) throw new Error("This PDF is empty. Choose a PDF file with content.");
                    const bytes = new Uint8Array(await file.arrayBuffer());
                    const count = await countPdfPages(bytes, file.size);
                    counted.push({ name: file.name, ...count });
                } catch (caught) {
                    nextFailures.push({
                        name: file.name,
                        message:
                            caught instanceof Error
                                ? caught.message
                                : "Could not read this PDF. It may be corrupt — try another file.",
                    });
                }
            }
            setResults(counted);
            setFailures(nextFailures);
        } finally {
            setBusy(false);
        }
    }, []);

    const totals = results.reduce(
        (acc, curr) => ({ totalPages: acc.totalPages + curr.pageCount, totalSize: acc.totalSize + curr.fileSize }),
        { totalPages: 0, totalSize: 0 },
    );
    const summaryText = [
        ...results.map((result) => `${result.name}: Pages: ${result.pageCount}, Size: ${result.fileSize} bytes`),
        ...(results.length > 1
            ? [`Total: Pages: ${totals.totalPages}, Size: ${totals.totalSize} bytes`]
            : []),
    ].join("\n");

    const copySummary = async () => {
        setCopyError(null);
        try {
            await navigator.clipboard.writeText(summaryText);
            setCopied(true);
        } catch {
            setCopyError("Could not copy — your browser blocked clipboard access. Select the result text and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="PDF Page Counter"
            description="Drop a PDF to see how many pages it has and how large it is. Counting happens in this tab — the file is never uploaded."
        >
            <div className="space-y-5">
                <FileDropZone
                    accept="application/pdf,.pdf"
                    multiple
                    className="max-w-none"
                    label="Drop a PDF here to count its pages"
                    description="One PDF or several — each file is counted locally and nothing leaves your device."
                    chooseLabel="Choose a PDF"
                    onFile={(file) => void countFiles([file])}
                    onFiles={(files) => void countFiles(files)}
                />

                {busy ? <p className="text-sm text-muted-foreground">Counting pages…</p> : null}

                {!busy && results.length === 0 && failures.length === 0 ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <Hash className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No PDF yet</p>
                        <p className="text-sm text-muted-foreground">
                            Drop a PDF above for a quick “how long is this?” — you will get its page count and file
                            size without opening a reader or uploading the file.
                        </p>
                    </div>
                ) : null}

                {failures.length > 0 ? (
                    <div role="alert" className="space-y-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {failures.map((failure) => (
                            <p key={`${failure.name}-${failure.message}`}>
                                <span className="font-medium">{failure.name}:</span> {failure.message}
                            </p>
                        ))}
                    </div>
                ) : null}

                {results.length > 0 ? (
                    <div aria-live="polite" className="space-y-4">
                        <ul className="space-y-2">
                            {results.map((result) => (
                                <li
                                    key={`${result.name}-${result.fileSize}-${result.pageCount}`}
                                    className="flex flex-wrap items-center gap-3 rounded-xl border bg-muted/40 p-4"
                                >
                                    <FileText className="size-5 shrink-0 text-muted-foreground" aria-hidden />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium">{result.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatBytes(result.fileSize)} · {result.fileSize.toLocaleString()} bytes
                                        </p>
                                    </div>
                                    <p className="text-right">
                                        <span className="block text-xl font-bold tracking-tight">{result.pageCount}</span>
                                        <span className="block text-xs text-muted-foreground">
                                            {result.pageCount === 1 ? "page" : "pages"}
                                        </span>
                                    </p>
                                </li>
                            ))}
                        </ul>

                        {results.length > 1 ? (
                            <p className="text-center text-sm text-muted-foreground">
                                Total:{" "}
                                <span className="font-semibold text-foreground">
                                    {totals.totalPages} {totals.totalPages === 1 ? "page" : "pages"}
                                </span>{" "}
                                · {formatBytes(totals.totalSize)} ({totals.totalSize.toLocaleString()} bytes) across{" "}
                                {results.length} files
                            </p>
                        ) : null}

                        {copyError ? (
                            <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                                {copyError}
                            </p>
                        ) : null}

                        <div className="flex justify-center">
                            <Button type="button" size="sm" onClick={() => void copySummary()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy result"}
                            </Button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
