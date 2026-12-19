"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToolFrame } from "@/components/tool-kit/frame";
import { getAllStatusCodes, lookupStatusCode } from "@/lib/http-status-codes";

type StatusCategory = "1xx" | "2xx" | "3xx" | "4xx" | "5xx";
type CategoryFilter = "all" | StatusCategory;

interface StatusEntry {
    code: string;
    description: string;
    category: StatusCategory;
}

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "1xx", label: "1xx" },
    { id: "2xx", label: "2xx" },
    { id: "3xx", label: "3xx" },
    { id: "4xx", label: "4xx" },
    { id: "5xx", label: "5xx" },
];

const ALL_CODES: StatusEntry[] = Object.entries(getAllStatusCodes())
    .map(([code, info]) => ({ code, description: info.description, category: info.category }))
    .sort((left, right) => Number(left.code) - Number(right.code));

function downloadList(text: string) {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const anchor = Object.assign(document.createElement("a"), { href: url, download: "http-status-codes.txt" });
    anchor.click();
    URL.revokeObjectURL(url);
}

export function HttpStatusCodesPage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<CategoryFilter>("all");
    const [copied, setCopied] = useState(false);

    const trimmed = query.trim();
    const needle = trimmed.toLowerCase();
    const lookup = trimmed ? lookupStatusCode(trimmed) : null;

    const filtered = ALL_CODES.filter((entry) => {
        if (category !== "all" && entry.category !== category) return false;
        if (!needle) return true;
        return entry.code.includes(needle) || entry.description.toLowerCase().includes(needle);
    });

    const listText = filtered.map((entry) => `${entry.code} ${entry.description} (${entry.category})`).join("\n");

    const copyList = () => {
        if (!navigator.clipboard) return;
        void navigator.clipboard.writeText(listText).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        });
    };

    const clearSearch = () => {
        setQuery("");
        setCategory("all");
    };

    return (
        <ToolFrame
            name="HTTP Status Codes"
            description="Look up an HTTP status code by number or name, or browse codes by category. Runs entirely in your browser."
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="http-status-code-search">Status code or name</Label>
                    <Input
                        id="http-status-code-search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="404 or Not Found"
                        autoComplete="off"
                        spellCheck={false}
                    />
                    <p className="text-xs text-muted-foreground">
                        Enter a code such as 200, 404 or 500, or search by description.
                    </p>
                </div>

                <div className="space-y-2">
                    <p id="http-status-category-label" className="text-sm leading-none font-medium">
                        Category
                    </p>
                    <div className="flex flex-wrap gap-2" role="group" aria-labelledby="http-status-category-label">
                        {CATEGORIES.map((item) => (
                            <Button
                                key={item.id}
                                type="button"
                                size="sm"
                                variant={category === item.id ? "default" : "outline"}
                                aria-pressed={category === item.id}
                                onClick={() => setCategory(item.id)}
                            >
                                {item.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div aria-live="polite" className="min-h-6">
                    {lookup ? (
                        <p className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="font-mono font-semibold">{trimmed}</span>
                            <span>{lookup.description}</span>
                            <Badge variant="outline">{lookup.category}</Badge>
                        </p>
                    ) : trimmed && /^\d+$/.test(trimmed) ? (
                        <p className="text-sm text-destructive">
                            Unknown status code: {trimmed}. Enter a valid HTTP status code, such as 200, 404 or 500.
                        </p>
                    ) : trimmed && filtered.length === 0 ? (
                        <p className="text-sm text-destructive">
                            No status codes match {trimmed}. Try a different code or name.
                        </p>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            {trimmed
                                ? `${filtered.length} matching code${filtered.length === 1 ? "" : "s"}`
                                : "Enter a code to look it up, or browse the list below."}
                        </p>
                    )}
                </div>

                {filtered.length > 0 ? (
                    <ul className="divide-y rounded-md border">
                        {filtered.map((entry) => (
                            <li key={entry.code}>
                                <button
                                    type="button"
                                    onClick={() => setQuery(entry.code)}
                                    aria-label={`Show details for ${entry.code} ${entry.description}`}
                                    className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="font-mono font-semibold">{entry.code}</span>
                                        <span>{entry.description}</span>
                                    </span>
                                    <Badge variant="outline">{entry.category}</Badge>
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : null}

                <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" size="sm" disabled={!filtered.length} onClick={copyList}>
                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                        {copied ? "Copied" : "Copy list"}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={!filtered.length}
                        onClick={() => downloadList(listText)}
                    >
                        <Download className="size-4" />
                        Download list
                    </Button>
                    {trimmed || category !== "all" ? (
                        <Button type="button" variant="ghost" size="sm" onClick={clearSearch}>
                            Clear
                        </Button>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
