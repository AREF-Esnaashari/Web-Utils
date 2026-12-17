"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/components/layout/locale-provider";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { downloadBytes } from "@/components/offline/download";
import { imagesToPdf, mergePdfs, rotatePdf, splitPdf, tableToPdf } from "@/lib/pdf-ops";
import { extractZip, makeZip } from "@/lib/zip-ops";
import { CASE_OPTIONS, changeCase, countText, type CaseOption } from "@/lib/text-ops";
import { classicalCiphers } from "@/lib/tools/text";
import { base64ToUtf8, decodeUrl, encodeUrl, hashText, utf8ToBase64 } from "@/lib/encoding-ops";
import { csvToXlsx, sheetToCsv, xlsxToSheets, type WorkbookSheet } from "@/lib/xlsx-ops";
import { parseCsv } from "@/lib/csv";
import { localizedToolName } from "@/lib/i18n";
import type { FileDropZoneProps } from "@/components/shared/file-drop-zone";

const META: Record<string, { title: string; description: string }> = {
    "merge-pdf": { title: "Merge PDF", description: "Combine PDF files in the order you pick. Nothing is uploaded." },
    "split-pdf": { title: "Split PDF", description: "Save every page of a PDF as its own file, packed in a zip." },
    "rotate-pdf": { title: "Rotate PDF", description: "Turn every page 90, 180 or 270 degrees and download a new PDF." },
    "images-to-pdf": { title: "Images to PDF", description: "Put JPG or PNG images on their own pages in one PDF." },
    "word-counter": { title: "Word Counter", description: "Count words, characters, lines and reading time in this tab." },
    "case-converter": { title: "Case Converter", description: "Switch text between upper, lower, title, camel, snake and kebab case." },
    base64: { title: "Base64", description: "Encode or decode UTF-8 text as base64 locally." },
    "hash-generator": { title: "Hash Generator", description: "Hash text with SHA-1, SHA-256, SHA-384 or SHA-512 in this browser." },
    "url-encoder": { title: "URL Encoder", description: "Encode or decode URL components without sending them anywhere." },
    "zip-maker": { title: "Zip Maker", description: "Pack files into a zip archive on this device." },
    "zip-extractor": { title: "Zip Extractor", description: "Unpack a zip archive and download each file locally." },
    "csv-to-xlsx": { title: "CSV to Excel", description: "Turn a CSV file into an .xlsx workbook in this tab." },
    "xlsx-to-csv": { title: "Excel to CSV", description: "Export every sheet of a workbook as CSV, locally." },
    "excel-viewer": { title: "Excel Viewer", description: "Open an .xlsx workbook and browse each sheet as a table." },
    "excel-to-pdf": { title: "Excel to PDF", description: "Print a CSV or Excel sheet as a PDF table. Nothing is uploaded." },
};

/** `children` renders below the tool; pages pass server-rendered help content. */
export function OfflineToolPage({ slug, children }: { slug: string; children?: ReactNode }) {
    const { toolName, toolDescription } = useI18n();
    const meta = META[slug] ?? { title: slug, description: "" };
    const title = toolName({ name: meta.title });
    const description = toolDescription({ name: meta.title, description: meta.description });
    return (
        <ToolPageShell
            toolSlot={
                <div className="h-full min-h-0 overflow-auto bg-background custom-scrollbar">
                    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 md:p-8">
                        <header className="space-y-2">
                            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                            <p className="text-sm text-muted-foreground">{description}</p>
                        </header>
                        <div className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
                            <ToolBody slug={slug} />
                        </div>
                    </div>
                </div>
            }
        >
            {children}
        </ToolPageShell>
    );
}

function ToolBody({ slug }: { slug: string }) {
    const { t } = useI18n();
    if (slug === "classical-ciphers") return <ClassicalCiphersTool />;
    if (slug === "merge-pdf") return <MergePdfTool />;
    if (slug === "split-pdf") return <SplitPdfTool />;
    if (slug === "rotate-pdf") return <RotatePdfTool />;
    if (slug === "images-to-pdf") return <ImagesToPdfTool />;
    if (slug === "word-counter") return <WordCounterTool />;
    if (slug === "case-converter") return <CaseConverterTool />;
    if (slug === "base64") return <Base64Tool />;
    if (slug === "hash-generator") return <HashTool />;
    if (slug === "url-encoder") return <UrlTool />;
    if (slug === "zip-maker") return <ZipMakerTool />;
    if (slug === "zip-extractor") return <ZipExtractorTool />;
    if (slug === "csv-to-xlsx") return <CsvToXlsxTool />;
    if (slug === "xlsx-to-csv") return <XlsxToCsvTool />;
    if (slug === "excel-viewer") return <ExcelViewerTool />;
    if (slug === "excel-to-pdf") return <ExcelToPdfTool />;
    return <p className="text-sm text-muted-foreground">{t("status.comingSoon")}</p>;
}

function LocalizedDrop(props: Omit<FileDropZoneProps, "label" | "description" | "chooseLabel">) {
    const { t } = useI18n();
    return (
        <FileDropZone
            {...props}
            className="max-w-none"
            label={t("catalog.dropFiles")}
            description={t("catalog.dropHint")}
            chooseLabel={t("catalog.chooseFile")}
        />
    );
}

function useBusy() {
    const { t } = useI18n();
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const run = async (work: () => Promise<void>) => {
        setError(null);
        setBusy(true);
        try {
            await work();
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : t("catalog.error"));
        } finally {
            setBusy(false);
        }
    };
    return { error, busy, run };
}

function MergePdfTool() {
    const { locale, t } = useI18n();
    const [files, setFiles] = useState<File[]>([]);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop
                accept="application/pdf"
                multiple
                onFile={() => undefined}
                onFiles={setFiles}
            />
            {files.length > 0 ? (
                <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                    {files.map((file) => (
                        <li key={`${file.name}-${file.size}`}>{file.name}</li>
                    ))}
                </ol>
            ) : null}
            <Button
                disabled={busy || files.length < 1}
                onClick={() =>
                    run(async () => {
                        const buffers = await Promise.all(files.map((file) => file.arrayBuffer()));
                        const bytes = await mergePdfs(buffers);
                        downloadBytes(bytes, "merged.pdf", "application/pdf");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : localizedToolName(locale, "Merge")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function SplitPdfTool() {
    const { locale, t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop accept="application/pdf" onFile={setFile} />
            <Button
                disabled={busy || !file}
                onClick={() =>
                    run(async () => {
                        if (!file) return;
                        const parts = await splitPdf(await file.arrayBuffer());
                        const { zipSync } = await import("fflate");
                        const record: Record<string, Uint8Array> = {};
                        for (const part of parts) record[part.name] = part.bytes;
                        downloadBytes(zipSync(record), "pages.zip", "application/zip");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : localizedToolName(locale, "Split")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function RotatePdfTool() {
    const { locale, t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const [angle, setAngle] = useState<"90" | "180" | "270">("90");
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop accept="application/pdf" onFile={setFile} />
            <div className="space-y-2">
                <Label htmlFor="rotate-angle">{localizedToolName(locale, "Rotate")}</Label>
                <Select value={angle} onValueChange={(value) => setAngle(value as "90" | "180" | "270")}>
                    <SelectTrigger id="rotate-angle" className="w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="90">90°</SelectItem>
                        <SelectItem value="180">180°</SelectItem>
                        <SelectItem value="270">270°</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button
                disabled={busy || !file}
                onClick={() =>
                    run(async () => {
                        if (!file) return;
                        const bytes = await rotatePdf(await file.arrayBuffer(), Number(angle) as 90 | 180 | 270);
                        downloadBytes(bytes, "rotated.pdf", "application/pdf");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : localizedToolName(locale, "Rotate")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function ImagesToPdfTool() {
    const { t } = useI18n();
    const [files, setFiles] = useState<File[]>([]);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop
                accept="image/jpeg,image/png,.jpg,.jpeg,.png"
                multiple
                onFile={() => undefined}
                onFiles={setFiles}
            />
            <Button
                disabled={busy || files.length < 1}
                onClick={() =>
                    run(async () => {
                        const images = await Promise.all(
                            files.map(async (file) => ({ bytes: await file.arrayBuffer(), type: file.type || file.name })),
                        );
                        const bytes = await imagesToPdf(images);
                        downloadBytes(bytes, "images.pdf", "application/pdf");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : t("catalog.run")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function WordCounterTool() {
    const { t } = useI18n();
    const [text, setText] = useState("");
    const counts = useMemo(() => countText(text), [text]);
    return (
        <div className="space-y-4">
            <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={12} aria-label={t("catalog.input")} />
            <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                {Object.entries(counts).map(([key, value]) => (
                    <div key={key} className="rounded-lg border p-3">
                        <dt className="text-muted-foreground">{key}</dt>
                        <dd className="font-mono text-lg tabular-nums">{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

function CaseConverterTool() {
    const { t } = useI18n();
    const [text, setText] = useState("");
    const [to, setTo] = useState<CaseOption>("upper");
    const result = useMemo(() => changeCase(text, to), [text, to]);
    return (
        <div className="space-y-4">
            <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={8} aria-label={t("catalog.input")} />
            <Select value={to} onValueChange={(value) => setTo(value as CaseOption)}>
                <SelectTrigger className="w-48" aria-label="Case">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {CASE_OPTIONS.map((option) => (
                        <SelectItem key={option} value={option}>
                            {option}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Textarea readOnly value={result} rows={8} aria-label={t("catalog.result")} />
        </div>
    );
}

function Base64Tool() {
    const { locale, t } = useI18n();
    const [text, setText] = useState("");
    const [mode, setMode] = useState<"encode" | "decode">("encode");
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    return (
        <div className="space-y-4">
            <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={8} aria-label={t("catalog.input")} />
            <div className="flex gap-2">
                <Button
                    type="button"
                    variant={mode === "encode" ? "default" : "outline"}
                    onClick={() => setMode("encode")}
                >
                    {localizedToolName(locale, "Encode")}
                </Button>
                <Button
                    type="button"
                    variant={mode === "decode" ? "default" : "outline"}
                    onClick={() => setMode("decode")}
                >
                    {localizedToolName(locale, "Decode")}
                </Button>
                <Button
                    type="button"
                    onClick={() => {
                        try {
                            setError(null);
                            setResult(mode === "encode" ? utf8ToBase64(text) : base64ToUtf8(text));
                        } catch (caught) {
                            setError(caught instanceof Error ? caught.message : t("catalog.error"));
                        }
                    }}
                >
                    {localizedToolName(locale, "Convert")}
                </Button>
            </div>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Textarea readOnly value={result} rows={8} aria-label={t("catalog.result")} />
        </div>
    );
}

function HashTool() {
    const { locale, t } = useI18n();
    const [text, setText] = useState("");
    const [algorithm, setAlgorithm] = useState<"SHA-1" | "SHA-256" | "SHA-384" | "SHA-512">("SHA-256");
    const [result, setResult] = useState("");
    return (
        <div className="space-y-4">
            <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={8} aria-label={t("catalog.input")} />
            <Select value={algorithm} onValueChange={(value) => setAlgorithm(value as typeof algorithm)}>
                <SelectTrigger className="w-40" aria-label={localizedToolName(locale, "Hash")}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="SHA-1">SHA-1</SelectItem>
                    <SelectItem value="SHA-256">SHA-256</SelectItem>
                    <SelectItem value="SHA-384">SHA-384</SelectItem>
                    <SelectItem value="SHA-512">SHA-512</SelectItem>
                </SelectContent>
            </Select>
            <Button
                type="button"
                onClick={async () => setResult(await hashText(text, algorithm))}
            >
                {localizedToolName(locale, "Hash")}
            </Button>
            <Textarea readOnly value={result} rows={4} aria-label={t("catalog.result")} />
        </div>
    );
}

function UrlTool() {
    const { locale, t } = useI18n();
    const [text, setText] = useState("");
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    return (
        <div className="space-y-4">
            <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={8} aria-label={t("catalog.input")} />
            <div className="flex flex-wrap gap-2">
                <Button
                    type="button"
                    onClick={() => {
                        setError(null);
                        setResult(encodeUrl(text, true));
                    }}
                >
                    {localizedToolName(locale, "Encode")}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                        try {
                            setError(null);
                            setResult(decodeUrl(text));
                        } catch (caught) {
                            setError(caught instanceof Error ? caught.message : t("catalog.error"));
                        }
                    }}
                >
                    {localizedToolName(locale, "Decode")}
                </Button>
            </div>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Textarea readOnly value={result} rows={8} aria-label={t("catalog.result")} />
        </div>
    );
}

function ZipMakerTool() {
    const { locale, t } = useI18n();
    const [files, setFiles] = useState<File[]>([]);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop
                accept="*/*"
                multiple
                onFile={() => undefined}
                onFiles={setFiles}
            />
            <Button
                disabled={busy || files.length < 1}
                onClick={() =>
                    run(async () => {
                        const entries = await Promise.all(
                            files.map(async (file) => ({
                                name: file.name,
                                bytes: new Uint8Array(await file.arrayBuffer()),
                            })),
                        );
                        downloadBytes(makeZip(entries), "archive.zip", "application/zip");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : localizedToolName(locale, "Zip")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function ZipExtractorTool() {
    const { locale, t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop accept=".zip,application/zip" onFile={setFile} />
            <Button
                disabled={busy || !file}
                onClick={() =>
                    run(async () => {
                        if (!file) return;
                        const entries = extractZip(new Uint8Array(await file.arrayBuffer()));
                        if (entries.length === 0) throw new Error(t("catalog.error"));
                        for (const entry of entries) {
                            downloadBytes(entry.bytes, entry.name, "application/octet-stream");
                        }
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : localizedToolName(locale, "Extract")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function CsvToXlsxTool() {
    const { t } = useI18n();
    const [text, setText] = useState("name,score\nAda,10\nGrace,9");
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={10} aria-label={t("catalog.input")} />
            <Button
                disabled={busy || text.trim() === ""}
                onClick={() =>
                    run(async () => {
                        downloadBytes(csvToXlsx(text), "table.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : t("catalog.run")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function XlsxToCsvTool() {
    const { t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop
                accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onFile={setFile}
            />
            <Button
                disabled={busy || !file}
                onClick={() =>
                    run(async () => {
                        if (!file) return;
                        const sheets = xlsxToSheets(new Uint8Array(await file.arrayBuffer()));
                        if (sheets.length === 1) {
                            downloadBytes(new TextEncoder().encode(sheetToCsv(sheets[0])), `${sheets[0].name}.csv`, "text/csv");
                            return;
                        }
                        downloadBytes(
                            makeZip(
                                sheets.map((sheet) => ({
                                    name: `${sheet.name}.csv`,
                                    bytes: new TextEncoder().encode(sheetToCsv(sheet)),
                                })),
                            ),
                            "sheets.zip",
                            "application/zip",
                        );
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : t("catalog.run")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function ExcelViewerTool() {
    const { t } = useI18n();
    const [sheets, setSheets] = useState<WorkbookSheet[]>([]);
    const [active, setActive] = useState(0);
    const { error, busy, run } = useBusy();
    const sheet = sheets[active];
    return (
        <div className="space-y-4">
            <LocalizedDrop
                accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onFile={(file) =>
                    run(async () => {
                        const next = xlsxToSheets(new Uint8Array(await file.arrayBuffer()));
                        setSheets(next);
                        setActive(0);
                    })
                }
            />
            {sheets.length > 1 ? (
                <div className="flex flex-wrap gap-2">
                    {sheets.map((item, index) => (
                        <Button
                            key={item.name}
                            type="button"
                            size="sm"
                            variant={index === active ? "default" : "outline"}
                            onClick={() => setActive(index)}
                        >
                            {item.name}
                        </Button>
                    ))}
                </div>
            ) : null}
            {sheet ? (
                <div className="overflow-auto rounded-lg border">
                    <table className="w-full text-left text-sm">
                        <tbody>
                            {sheet.rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="border-b">
                                    {row.map((cell, cellIndex) => (
                                        <td key={cellIndex} className="px-2 py-1 font-mono text-xs">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : null}
            {busy ? <p className="text-sm text-muted-foreground">{t("catalog.working")}</p> : null}
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

function ClassicalCiphersTool() {
    const { t } = useI18n();
    const { busy } = useBusy();
    const [text, setText] = useState("");
    const [shift, setShift] = useState("13");
    const [result, setResult] = useState("");
    const [error, setError] = useState<string | null>(null);
    return (
        <div className="space-y-4">
            <Textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                rows={8}
                aria-label={t("catalog.input")}
            />
            <div className="flex gap-2">
                <Input
                    type="number"
                    placeholder="13"
                    value={shift}
                    onChange={(event) => setShift(event.target.value)}
                />
            </div>
            <Button
                type="button"
                disabled={busy}
                onClick={() => {
                    try {
                        setError(null);
                        setResult(classicalCiphers(text, { a: shift }));
                    } catch (caught) {
                        setError(caught instanceof Error ? caught.message : t("catalog.error"));
                    }
                }}
            >
                {t("catalog.run")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Textarea readOnly value={result} rows={8} aria-label={t("catalog.result")} />
        </div>
    );
}

function ExcelToPdfTool() {
    const { t } = useI18n();
    const [file, setFile] = useState<File | null>(null);
    const { error, busy, run } = useBusy();
    return (
        <div className="space-y-4">
            <LocalizedDrop
                accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onFile={setFile}
            />
            <Button
                disabled={busy || !file}
                onClick={() =>
                    run(async () => {
                        if (!file) return;
                        const bytes = new Uint8Array(await file.arrayBuffer());
                        const name = file.name.toLowerCase();
                        const rows = name.endsWith(".csv")
                            ? parseCsv(new TextDecoder().decode(bytes))
                            : (xlsxToSheets(bytes)[0]?.rows ?? []);
                        const pdf = await tableToPdf(rows, file.name.replace(/\.[^.]+$/, "") || "Sheet");
                        downloadBytes(pdf, "sheet.pdf", "application/pdf");
                    })
                }
            >
                <Download className="size-4" /> {busy ? t("catalog.working") : t("catalog.run")}
            </Button>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}
