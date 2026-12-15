"use client";

import { useState } from "react";
import { Check, Copy, Download, FileSearch } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToolFrame } from "@/components/tools/_frame";
import { downloadBytes } from "@/components/offline/download";
import { useI18n } from "@/components/layout/locale-provider";
import { pageBoxOrientation, pageBoxPaperName, type PdfPageBox } from "@/lib/page-boxes";

export function PdfPageDimensionsPage() {
    const { t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const [boxes, setBoxes] = useState<PdfPageBox[]>([]);
    const [report, setReport] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [copied, setCopied] = useState(false);

    const reset = () => {
        setBoxes([]);
        setReport("");
        setError(null);
        setCopied(false);
    };

    const run = async () => {
        if (!file) return;
        reset();
        setBusy(true);
        try {
            const [{ pdfPageBoxes }, { formatPageBoxes }] = await Promise.all([
                import("@/lib/pdf-ops"),
                import("@/lib/page-boxes"),
            ]);
            const next = await pdfPageBoxes(new Uint8Array(await file.arrayBuffer()));
            setBoxes(next);
            setReport(formatPageBoxes(next, file.name));
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };

    const copyReport = async () => {
        if (!report) return;
        try {
            await navigator.clipboard.writeText(report);
            setCopied(true);
            setError(null);
        } catch {
            setError("Could not copy the report. Select the text in the table and copy it manually.");
        }
    };

    const downloadCsv = async () => {
        if (!boxes.length) return;
        const { pageBoxesCsv } = await import("@/lib/page-boxes");
        const base = (file?.name ?? "document").replace(/\.pdf$/i, "") || "document";
        downloadBytes(new TextEncoder().encode(pageBoxesCsv(boxes)), `${base}-page-dimensions.csv`, "text/csv");
    };

    const paperNames = [...new Set(boxes.map((box) => `${box.widthPt}×${box.heightPt} pt`))];

    return (
        <ToolFrame
            name="PDF Page Dimensions"
            description="Show the width and height of every PDF page in points and millimetres. Files never leave the device."
        >
            <div className="space-y-4">
                <FileDropZone
                    accept="application/pdf,.pdf"
                    className="max-w-none"
                    label={t("catalog.dropFiles")}
                    description={t("catalog.dropHint")}
                    chooseLabel={t("catalog.chooseFile")}
                    onFile={(next) => {
                        setFile(next);
                        reset();
                    }}
                />
                <div className="flex flex-wrap items-center gap-2">
                    <Button type="button" disabled={busy || !file} onClick={() => void run()}>
                        <FileSearch className="size-4" />
                        {busy ? t("catalog.working") : "Show page dimensions"}
                    </Button>
                    {boxes.length ? (
                        <>
                            <Button type="button" variant="outline" onClick={() => void copyReport()}>
                                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                {copied ? "Copied" : "Copy report"}
                            </Button>
                            <Button type="button" variant="outline" onClick={() => void downloadCsv()}>
                                <Download className="size-4" />
                                Download CSV
                            </Button>
                        </>
                    ) : null}
                </div>
                {error ? (
                    <p className="text-sm text-destructive" role="alert">
                        {error}
                    </p>
                ) : null}
                {busy ? (
                    <p className="text-sm text-muted-foreground" role="status">
                        {t("catalog.working")}
                    </p>
                ) : null}
                {boxes.length ? (
                    <Table aria-label="Page dimensions">
                        <TableCaption>
                            {boxes.length} page{boxes.length === 1 ? "" : "s"} in {file?.name}.
                            {paperNames.length > 1 ? ` Mixed sizes: ${paperNames.length} different page boxes.` : ""}
                            {boxes.some((box) => box.rotation !== 0)
                                ? " Rotation is the page /Rotate value, so printed orientation can differ."
                                : ""}
                        </TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Page</TableHead>
                                <TableHead>Size (pt)</TableHead>
                                <TableHead>Size (mm)</TableHead>
                                <TableHead>Paper</TableHead>
                                <TableHead>Orientation</TableHead>
                                <TableHead>Rotation</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {boxes.map((box) => (
                                <TableRow key={box.page}>
                                    <TableCell className="font-mono tabular-nums">{box.page}</TableCell>
                                    <TableCell className="font-mono tabular-nums">
                                        {box.widthPt} × {box.heightPt}
                                    </TableCell>
                                    <TableCell className="font-mono tabular-nums">
                                        {box.widthMm} × {box.heightMm}
                                    </TableCell>
                                    <TableCell>{pageBoxPaperName(box)}</TableCell>
                                    <TableCell>{pageBoxOrientation(box)}</TableCell>
                                    <TableCell className="font-mono tabular-nums">{box.rotation}°</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : null}
                {!boxes.length && !busy && !error ? (
                    <p className="text-sm text-muted-foreground">
                        Drop a PDF and run the tool to see each page box in points and millimetres.
                    </p>
                ) : null}
            </div>
        </ToolFrame>
    );
}
