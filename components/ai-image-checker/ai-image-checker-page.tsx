"use client";

import React, { useCallback, useEffect, useState } from "react";
import { FileSearch, ImageUp, Info, Loader2, ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type ProvenanceReport, inspectImage } from "@/lib/ai-provenance";

const VERDICTS = {
    "ai-marked": {
        icon: ShieldAlert,
        title: "AI-generation markers found",
        body: "The file's metadata says it was made or edited with generative AI.",
        tone: "bg-amber-500/15 text-amber-800 dark:text-amber-200",
    },
    "possibly-ai": {
        icon: ShieldQuestion,
        title: "Provenance data found, no explicit AI claim",
        body: "The file has provenance or generator-related metadata, but nothing that states it was AI-generated. Check the details below.",
        tone: "bg-sky-500/15 text-sky-800 dark:text-sky-200",
    },
    "no-markers": {
        icon: ShieldCheck,
        title: "No AI markers in the metadata",
        body: "This does not prove the image is human-made. Metadata is often removed by screenshots, messaging apps and social networks.",
        tone: "bg-muted text-foreground",
    },
} as const;

export function AiImageCheckerPage() {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [report, setReport] = useState<ProvenanceReport | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragging, setDragging] = useState(false);

    useEffect(() => () => {
        if (preview) URL.revokeObjectURL(preview);
    }, [preview]);

    const load = useCallback(async (f: File) => {
        setFile(f);
        setError(null);
        setReport(null);
        setPreview(f.type.startsWith("image/") ? URL.createObjectURL(f) : null);
        setBusy(true);
        try {
            const r = await inspectImage(new Uint8Array(await f.arrayBuffer()));
            if (r.format === "unknown") setError("This isn't a PNG, JPEG or WebP image, so its metadata can't be read here.");
            setReport(r);
        } catch (e) {
            setError(`Couldn't read the file: ${(e as Error).message}`);
        } finally {
            setBusy(false);
        }
    }, []);

    useEffect(() => {
        const onPaste = (e: ClipboardEvent) => {
            const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/"));
            if (f) void load(f);
        };
        window.addEventListener("paste", onPaste);
        return () => window.removeEventListener("paste", onPaste);
    }, [load]);

    const verdict = report && report.format !== "unknown" ? VERDICTS[report.verdict] : null;

    return (
        <div className="flex h-full w-full flex-col overflow-auto bg-background custom-scrollbar">
            <div className="mx-auto w-full max-w-4xl flex-1 space-y-6 p-4 md:p-6">
                <header className="space-y-1">
                    <h1 className="flex items-center gap-3 text-2xl font-black tracking-tight md:text-3xl">
                        <FileSearch className="size-7 text-primary" /> AI Image Checker
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        See whether an image carries AI-generation or provenance metadata: C2PA Content Credentials, the IPTC
                        &quot;digital source type&quot;, Stable Diffusion, ComfyUI and other generator parameters, and EXIF
                        generator names. The image is read in your browser and never uploaded.
                    </p>
                </header>

                <label
                    onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setDragging(false);
                        const f = e.dataTransfer.files[0];
                        if (f) void load(f);
                    }}
                    className={cn(
                        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
                        dragging ? "border-primary bg-primary/5" : "hover:bg-muted/50",
                    )}
                >
                    <ImageUp className="size-8 text-muted-foreground" />
                    <span className="font-semibold">Drop an image, paste it, or click to choose</span>
                    <span className="text-xs text-muted-foreground">PNG, JPEG or WebP</span>
                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void load(f);
                        }}
                    />
                </label>

                {busy && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="size-4 animate-spin" /> Reading metadata…
                    </p>
                )}
                {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

                {file && report && verdict && (
                    <div className="grid gap-6 md:grid-cols-[200px_1fr]" aria-live="polite">
                        <div className="space-y-2">
                            {preview && (
                                // eslint-disable-next-line @next/next/no-img-element -- local object URL preview
                                <img src={preview} alt={`Preview of ${file.name}`} className="w-full rounded-lg border object-contain" />
                            )}
                            <p className="break-all text-xs text-muted-foreground">
                                {file.name} · {report.format.toUpperCase()} · {file.size.toLocaleString()} bytes
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className={cn("flex gap-3 rounded-lg p-4", verdict.tone)}>
                                <verdict.icon className="mt-0.5 size-6 shrink-0" />
                                <div>
                                    <p className="font-bold">{verdict.title}</p>
                                    <p className="text-sm">{verdict.body}</p>
                                </div>
                            </div>

                            {report.findings.length > 0 && (
                                <ul className="divide-y rounded-lg border">
                                    {report.findings.map((f, i) => (
                                        <li key={i} className="space-y-1 p-3">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="font-semibold">{f.label}</span>
                                                <span
                                                    className={cn(
                                                        "rounded px-1.5 py-0.5 text-[10px] font-bold uppercase",
                                                        f.strength === "strong" ? "bg-amber-500/20 text-amber-800 dark:text-amber-200" : "bg-muted text-muted-foreground",
                                                    )}
                                                >
                                                    {f.strength === "strong" ? "explicit" : "hint"}
                                                </span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">{f.source}</p>
                                            <p className="break-all font-mono text-xs">{f.detail}</p>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {report.hasC2pa && (
                                <p className="flex gap-2 text-xs text-muted-foreground">
                                    <Info className="size-4 shrink-0" />
                                    This checker detects the C2PA manifest and reads its labels. It doesn&apos;t validate the
                                    manifest&apos;s cryptographic signature. Use a Content Credentials verifier for that.
                                </p>
                            )}

                            {report.metadata.length > 0 && (
                                <details className="rounded-lg border p-3">
                                    <summary className="cursor-pointer text-sm font-semibold">Raw metadata ({report.metadata.length})</summary>
                                    <div className="mt-3 space-y-3">
                                        {report.metadata.map((m, i) => (
                                            <div key={i}>
                                                <p className="text-xs font-semibold text-muted-foreground">{m.source}</p>
                                                <pre className="max-h-60 overflow-auto rounded bg-muted p-2 font-mono text-[11px] whitespace-pre-wrap break-all">{m.text}</pre>
                                            </div>
                                        ))}
                                    </div>
                                </details>
                            )}

                            <Button variant="outline" size="sm" onClick={() => { setFile(null); setReport(null); setPreview(null); }}>
                                Check another image
                            </Button>
                        </div>
                    </div>
                )}

                <section className="space-y-2 rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground">
                    <h2 className="font-semibold text-foreground">What this can and can&apos;t tell you</h2>
                    <ul className="list-disc space-y-1 pl-5">
                        <li>It reads labels that generators and editors write into the file. It doesn&apos;t analyse the pixels.</li>
                        <li>Invisible watermarks embedded in the pixels (such as SynthID) can&apos;t be read in a browser.</li>
                        <li>Screenshots, re-saving and most social networks strip metadata, so a missing marker is not evidence either way.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
