"use client";

import { useState } from "react";
import { Copy, Download, FileText } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/components/offline/download";
import { useI18n } from "@/components/layout/locale-provider";
import { ToolFrame } from "@/components/tools/_frame";
import { extractPdfText } from "@/lib/pdf-ops";

export function PdfToTextPage() {
    const { t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [busy, setBusy] = useState(false);

    const chooseFile = (next: File) => {
        setFile(next);
        setResult(null);
        setError(null);
        setCopied(false);
    };

    const runExtract = async () => {
        if (!file) return;
        setError(null);
        setCopied(false);
        setBusy(true);
        try {
            const bytes = new Uint8Array(await file.arrayBuffer());
            setResult(await extractPdfText(bytes));
        } catch (caught) {
            setResult(null);
            setError(
                caught instanceof Error
                    ? `${caught.message} Try a valid, unencrypted PDF file.`
                    : "Could not read this PDF. Try a valid, unencrypted PDF file.",
            );
        } finally {
            setBusy(false);
        }
    };

    const copyResult = async () => {
        if (!result) return;
        try {
            await navigator.clipboard.writeText(result);
            setCopied(true);
            setError(null);
        } catch {
            setError("Copy failed. Select the extracted text and copy it manually.");
        }
    };

    const downloadResult = () => {
        if (!result || !file) return;
        const stem = file.name.replace(/\.pdf$/i, "").trim() || "pdf-to-text";
        downloadBytes(new TextEncoder().encode(result), `${stem}.txt`, "text/plain");
    };

    const wordCount = result ? result.trim().split(/\s+/).filter(Boolean).length : 0;

    return (
        <ToolFrame
            name="PDF To Text"
            description="Extract the embedded text from a PDF in this browser, then copy it or download it as a .txt file. The file never leaves this device."
        >
            <div className="space-y-4">
                <FileDropZone
                    accept="application/pdf,.pdf"
                    multiple={false}
                    className="max-w-none"
                    label={t("catalog.dropFiles")}
                    description={t("catalog.dropHint")}
                    chooseLabel={t("catalog.chooseFile")}
                    onFile={chooseFile}
                />
                {!file ? (
                    <p className="text-sm text-muted-foreground">
                        Choose a PDF to extract its embedded text. Scanned or image-only PDFs contain no embedded text to extract.
                    </p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={busy || !file} onClick={() => void runExtract()}>
                        <FileText className="size-4" />
                        {busy ? t("catalog.working") : "Extract text"}
                    </Button>
                    <Button type="button" variant="outline" disabled={!result} onClick={() => void copyResult()}>
                        <Copy className="size-4" />
                        {copied ? "Copied" : "Copy text"}
                    </Button>
                    <Button type="button" variant="outline" disabled={!result} onClick={downloadResult}>
                        <Download className="size-4" />
                        Download .txt
                    </Button>
                </div>
                {error ? (
                    <p role="alert" className="text-sm text-destructive">
                        {error}
                    </p>
                ) : null}
                <div aria-live="polite" className="space-y-2">
                    {result !== null ? (
                        result ? (
                            <>
                                <p className="text-sm text-muted-foreground">
                                    {wordCount} words · {result.length} characters
                                </p>
                                <Textarea readOnly value={result} rows={12} aria-label={t("catalog.result")} />
                            </>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                No extractable text found in this PDF. It may be scanned or image-based, so there is no embedded text to copy.
                            </p>
                        )
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
