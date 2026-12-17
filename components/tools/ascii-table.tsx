"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Search, X } from "lucide-react";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    ASCII_TABLE,
    filterAsciiTable,
    formatAsciiTableCsv,
    formatAsciiTableText,
    matchesAsciiCategory,
    type AsciiCategoryFilter,
    type AsciiEntry,
} from "@/lib/ascii-table";

const CATEGORY_OPTIONS: readonly { id: AsciiCategoryFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "printable", label: "Printable" },
    { id: "control", label: "Control" },
    { id: "letters", label: "Letters" },
    { id: "digits", label: "Digits" },
    { id: "punctuation", label: "Symbols" },
];

export function AsciiTablePage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<AsciiCategoryFilter>("all");
    const [copiedKey, setCopiedKey] = useState<string | null>(null);
    const [copyError, setCopyError] = useState<string | null>(null);

    const categoryCounts = useMemo(() => {
        const counts: Record<AsciiCategoryFilter, number> = {
            all: ASCII_TABLE.length,
            printable: 0,
            control: 0,
            letters: 0,
            digits: 0,
            punctuation: 0,
        };
        for (const item of ASCII_TABLE) {
            if (matchesAsciiCategory(item, "printable")) counts.printable += 1;
            if (matchesAsciiCategory(item, "control")) counts.control += 1;
            if (matchesAsciiCategory(item, "letters")) counts.letters += 1;
            if (matchesAsciiCategory(item, "digits")) counts.digits += 1;
            if (matchesAsciiCategory(item, "punctuation")) counts.punctuation += 1;
        }
        return counts;
    }, []);

    const { entries, lookup } = useMemo(
        () => filterAsciiTable({ query, category }),
        [category, query],
    );

    const copyValue = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            setCopyError(null);
            window.setTimeout(() => {
                setCopiedKey((current) => (current === key ? null : current));
            }, 1500);
        } catch {
            setCopyError("Could not copy — your browser blocked clipboard access.");
        }
    };

    const downloadCsv = () => {
        if (entries.length === 0) return;
        const csv = formatAsciiTableCsv(entries);
        downloadBytes(
            new TextEncoder().encode(`${csv}\n`),
            "ascii-table.csv",
            "text/csv;charset=utf-8",
        );
    };

    const copyTableText = () => {
        if (entries.length === 0) return;
        void copyValue(formatAsciiTableText(entries), "table");
    };

    const copyTextForEntry = (entry: AsciiEntry) => {
        return entry.printable ? entry.char : `0x${entry.hex}`;
    };

    return (
        <ToolFrame
            name="ASCII Table"
            description="Browse all 128 standard 7-bit ASCII characters (0–127) with decimal, hex, octal, binary, C/JS escapes, and HTML entities, or look up any character or code. Runs 100% in your browser."
        >
            <div className="space-y-5">
                {/* Search / Lookup */}
                <div className="space-y-2">
                    <Label htmlFor="ascii-table-search">Character, code, or name</Label>
                    <div className="relative flex items-center gap-2">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="ascii-table-search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Type A, 65, 0x41, 0b01000001, 0o101, LF, or Space"
                                autoComplete="off"
                                spellCheck={false}
                                className="pl-8 pr-8 font-mono text-sm"
                            />
                            {query ? (
                                <button
                                    type="button"
                                    onClick={() => setQuery("")}
                                    aria-label="Clear search"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="size-4" />
                                </button>
                            ) : null}
                        </div>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="space-y-2">
                    <p id="ascii-category-label" className="text-sm font-medium leading-none">
                        Category
                    </p>
                    <div className="flex flex-wrap gap-2" role="group" aria-labelledby="ascii-category-label">
                        {CATEGORY_OPTIONS.map((item) => (
                            <Button
                                key={item.id}
                                type="button"
                                size="sm"
                                variant={category === item.id ? "default" : "outline"}
                                aria-pressed={category === item.id}
                                onClick={() => setCategory(item.id)}
                            >
                                {item.label} ({categoryCounts[item.id]})
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Lookup Error or Match Card */}
                {lookup.error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {lookup.error}
                    </p>
                ) : null}

                {copyError ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {copyError}
                    </p>
                ) : null}

                {lookup.entry ? (
                    <div
                        aria-live="polite"
                        className="rounded-lg border bg-muted/30 p-4 space-y-3"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                                <span className="inline-flex min-w-11 items-center justify-center rounded-md border bg-background px-2.5 py-1 font-mono text-lg font-bold">
                                    {lookup.entry.symbol}
                                </span>
                                <div>
                                    <p className="font-semibold">{lookup.entry.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {lookup.entry.printable ? "Printable character" : "Control character"} ·{" "}
                                        {lookup.entry.category}
                                    </p>
                                </div>
                            </div>
                            <Badge variant="outline" className="font-mono">
                                Dec {lookup.entry.code}
                            </Badge>
                        </div>

                        <dl className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                            <div className="rounded-md border bg-background p-2">
                                <dt className="text-muted-foreground">Hex</dt>
                                <dd className="font-mono font-semibold">0x{lookup.entry.hex}</dd>
                            </div>
                            <div className="rounded-md border bg-background p-2">
                                <dt className="text-muted-foreground">Octal</dt>
                                <dd className="font-mono font-semibold">{lookup.entry.octal}</dd>
                            </div>
                            <div className="rounded-md border bg-background p-2">
                                <dt className="text-muted-foreground">Binary</dt>
                                <dd className="font-mono font-semibold">{lookup.entry.binary}</dd>
                            </div>
                            <div className="rounded-md border bg-background p-2">
                                <dt className="text-muted-foreground">HTML / Escape</dt>
                                <dd className="font-mono font-semibold">
                                    {lookup.entry.htmlEntity}
                                    {lookup.entry.escape ? ` · ${lookup.entry.escape}` : ""}
                                </dd>
                            </div>
                        </dl>
                    </div>
                ) : null}

                {/* Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <p aria-live="polite" className="text-xs text-muted-foreground">
                        Showing {entries.length} of {ASCII_TABLE.length} characters
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={entries.length === 0}
                            onClick={copyTableText}
                        >
                            {copiedKey === "table" ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copiedKey === "table" ? "Copied" : "Copy table"}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={entries.length === 0}
                            onClick={downloadCsv}
                        >
                            <Download className="size-4" />
                            Download CSV
                        </Button>
                    </div>
                </div>

                {/* ASCII Table */}
                {entries.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg border">
                        <table className="w-full min-w-[640px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
                                    <th scope="col" className="px-3 py-2 font-medium">Dec</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Hex</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Oct</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Binary</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Char</th>
                                    <th scope="col" className="px-3 py-2 font-medium">Description</th>
                                    <th scope="col" className="px-3 py-2 font-medium">HTML / Escape</th>
                                    <th scope="col" className="px-3 py-2 text-right font-medium">Copy</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map((entry) => {
                                    const rowKey = `row-${entry.code}`;
                                    const isCopied = copiedKey === rowKey;
                                    return (
                                        <tr
                                            key={entry.code}
                                            className="border-b last:border-0 hover:bg-muted/30"
                                        >
                                            <td className="px-3 py-1.5 font-mono">{entry.code}</td>
                                            <td className="px-3 py-1.5 font-mono">0x{entry.hex}</td>
                                            <td className="px-3 py-1.5 font-mono">{entry.octal}</td>
                                            <td className="px-3 py-1.5 font-mono text-xs">{entry.binary}</td>
                                            <td className="px-3 py-1.5">
                                                <span
                                                    className={
                                                        entry.printable
                                                            ? "inline-block min-w-6 rounded bg-muted px-1.5 py-0.5 text-center font-mono font-semibold"
                                                            : "inline-block rounded border px-1.5 py-0.5 font-mono text-xs text-muted-foreground"
                                                    }
                                                >
                                                    {entry.symbol}
                                                </span>
                                            </td>
                                            <td className="px-3 py-1.5">{entry.name}</td>
                                            <td className="px-3 py-1.5 font-mono text-xs text-muted-foreground">
                                                {entry.htmlEntity}
                                                {entry.escape ? ` · ${entry.escape}` : ""}
                                            </td>
                                            <td className="px-3 py-1.5 text-right">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-7"
                                                    aria-label={`Copy ${entry.name}`}
                                                    onClick={() => void copyValue(copyTextForEntry(entry), rowKey)}
                                                >
                                                    {isCopied ? (
                                                        <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                                                    ) : (
                                                        <Copy className="size-3.5" />
                                                    )}
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : !lookup.error ? (
                    <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                        No ASCII characters matched &ldquo;{query}&rdquo; in the {category} category.
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
