"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, FileText, Search } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    EMPTY_HEADERS_MESSAGE,
    HTTP_HEADERS,
    filterHeaderReferences,
    findHeaderReference,
    formatHttpHeaders,
    parseHttpHeaders,
    type HttpHeaderReference,
} from "@/lib/http-headers";

type DirectionFilter = "all" | "request" | "response";

const DIRECTION_LABELS: Record<DirectionFilter, string> = {
    all: "All",
    request: "Request",
    response: "Response",
};

const SAMPLE = `GET /api/users HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <token>
Cache-Control: no-store

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: no-store
Set-Cookie: session=abc123; HttpOnly; Secure
Set-Cookie: theme=dark; Path=/`;

function directionLabel(direction: HttpHeaderReference["direction"]): string {
    if (direction === "both") return "Request & response";
    return direction === "request" ? "Request" : "Response";
}

export function HttpHeadersReferencePage() {
    const [query, setQuery] = useState("");
    const [direction, setDirection] = useState<DirectionFilter>("all");
    const [raw, setRaw] = useState("");
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState<string | null>(null);

    const references = useMemo(() => filterHeaderReferences(query, direction), [query, direction]);
    const parsed = useMemo(() => parseHttpHeaders(raw), [raw]);
    const normalized = useMemo(() => formatHttpHeaders(parsed.headers), [parsed.headers]);

    const updateRaw = (value: string) => {
        setRaw(value);
        setCopied(false);
        setCopyError(null);
    };

    const copyNormalized = async () => {
        try {
            await navigator.clipboard.writeText(normalized);
            setCopied(true);
            setCopyError(null);
        } catch {
            setCopyError("Could not copy — your browser blocked clipboard access. Select the text and copy it manually.");
        }
    };

    const downloadNormalized = () => {
        const blob = new Blob([`${normalized}\n`], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "http-headers.txt";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <ToolFrame
            name="HTTP Headers Reference"
            description="Look up common HTTP request and response headers, and paste a header block to validate, normalize and copy it. Everything runs locally in this tab."
        >
            <div className="space-y-8">
                <section className="space-y-4" aria-labelledby="headers-reference-heading">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h2 id="headers-reference-heading" className="text-lg font-semibold">
                                Header reference
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {references.length} of {HTTP_HEADERS.length} headers
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter headers by direction">
                            {(Object.keys(DIRECTION_LABELS) as DirectionFilter[]).map((value) => (
                                <Button
                                    key={value}
                                    type="button"
                                    size="sm"
                                    variant={direction === value ? "default" : "outline"}
                                    aria-pressed={direction === value}
                                    onClick={() => setDirection(value)}
                                >
                                    {DIRECTION_LABELS[value]}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="header-search">Search headers</Label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                            <Input
                                id="header-search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Content-Type, cache, CORS…"
                                className="pl-9"
                            />
                        </div>
                    </div>

                    <div aria-live="polite">
                        {references.length ? (
                            <ul className="grid gap-3 md:grid-cols-2">
                                {references.map((header) => (
                                    <li key={header.name} className="rounded-xl border bg-card p-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <code className="font-mono text-sm font-semibold">{header.name}</code>
                                            <Badge variant="outline">{directionLabel(header.direction)}</Badge>
                                        </div>
                                        <p className="mt-2 text-sm text-muted-foreground">{header.description}</p>
                                        <code className="mt-2 block overflow-x-auto rounded-md bg-muted px-2 py-1 text-xs">{header.example}</code>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="rounded-xl border border-dashed p-8 text-center">
                                <Search className="mx-auto size-8 text-muted-foreground" aria-hidden />
                                <p className="mt-2 font-semibold">No headers match “{query}”</p>
                                <p className="text-sm text-muted-foreground">
                                    Try a shorter search, or switch the direction filter back to All.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section className="space-y-4" aria-labelledby="headers-inspector-heading">
                    <div>
                        <h2 id="headers-inspector-heading" className="text-lg font-semibold">
                            Inspect a header block
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Paste headers one per line as <code>Name: value</code>. Request and status lines, plus HTTP/2
                            pseudo-headers, are ignored.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Label htmlFor="headers-input">Raw headers</Label>
                            <Button type="button" size="sm" variant="outline" onClick={() => updateRaw(SAMPLE)}>
                                <FileText className="size-4" />
                                Load example
                            </Button>
                        </div>
                        <Textarea
                            id="headers-input"
                            value={raw}
                            onChange={(event) => updateRaw(event.target.value)}
                            rows={10}
                            className="font-mono text-sm"
                            placeholder={SAMPLE}
                            aria-describedby="headers-input-help"
                        />
                        <p id="headers-input-help" className="text-xs text-muted-foreground">
                            Duplicate headers and their order are preserved. Folded continuation lines are joined.
                        </p>
                    </div>

                    {!raw.trim() ? (
                        <div className="rounded-xl border border-dashed p-8 text-center">
                            <FileText className="mx-auto size-8 text-muted-foreground" aria-hidden />
                            <p className="mt-2 font-semibold">Nothing to inspect yet</p>
                            <p className="text-sm text-muted-foreground">
                                Paste a header block above, or load the example, to see it parsed here.
                            </p>
                        </div>
                    ) : parsed.headers.length ? (
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-live="polite">
                                <span>
                                    {parsed.headers.length} header{parsed.headers.length === 1 ? "" : "s"} parsed
                                </span>
                                {parsed.skipped ? <span>· {parsed.skipped} start line{parsed.skipped === 1 ? "" : "s"} skipped</span> : null}
                                {parsed.errors.length ? (
                                    <span className="text-destructive">
                                        · {parsed.errors.length} line{parsed.errors.length === 1 ? "" : "s"} could not be read
                                    </span>
                                ) : null}
                            </div>

                            <div className="overflow-x-auto rounded-xl border">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-muted/50">
                                        <tr>
                                            <th scope="col" className="px-3 py-2 font-medium">Header</th>
                                            <th scope="col" className="px-3 py-2 font-medium">Value</th>
                                            <th scope="col" className="px-3 py-2 font-medium">Reference</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {parsed.headers.map((header, index) => (
                                            <tr key={`${header.name}-${header.line}-${index}`} className="border-t align-top">
                                                <td className="px-3 py-2 font-mono font-medium break-all">{header.name}</td>
                                                <td className="px-3 py-2 font-mono break-all">{header.value || "—"}</td>
                                                <td className="px-3 py-2 text-muted-foreground">
                                                    {findHeaderReference(header.name)?.description ?? "Not in the reference list."}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="headers-output">Normalized headers</Label>
                                <Textarea id="headers-output" readOnly value={normalized} rows={Math.min(12, parsed.headers.length + 1)} className="font-mono text-sm" />
                                <div className="flex flex-wrap items-center gap-2">
                                    <Button type="button" onClick={() => void copyNormalized()}>
                                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                        {copied ? "Copied" : "Copy headers"}
                                    </Button>
                                    <Button type="button" variant="outline" onClick={downloadNormalized}>
                                        <Download className="size-4" />
                                        Download .txt
                                    </Button>
                                </div>
                                {copyError ? (
                                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                                        {copyError}
                                    </p>
                                ) : null}
                            </div>
                        </div>
                    ) : (
                        <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
                            <p className="font-semibold">{EMPTY_HEADERS_MESSAGE}</p>
                            <p className="mt-1">Check that every line looks like <code>Content-Type: application/json</code>.</p>
                        </div>
                    )}

                    {parsed.errors.length ? (
                        <div role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                            <p className="font-semibold">Some lines could not be read</p>
                            <ul className="mt-1 list-disc space-y-1 pl-5">
                                {parsed.errors.map((error, index) => (
                                    <li key={`${error.line}-${index}`}>
                                        Line {error.line}: {error.reason} <code className="break-all">{error.text}</code>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : null}
                </section>
            </div>
        </ToolFrame>
    );
}
