"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { Check, Copy, Download, Trash2 } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import {
    DEFAULT_EXTRACT_LIST_OPTIONS,
    type ExtractListOptions,
    type ExtractListResult,
    type ExtractSeparator,
    type ExtractSort,
} from "@/lib/text-extract";

export interface ExtractorToggle {
    id: string;
    label: string;
    defaultValue: boolean;
}

const SEPARATOR_LABELS: Record<ExtractSeparator, string> = {
    newline: "New line",
    comma: "Comma",
    semicolon: "Semicolon",
    space: "Space",
};

/**
 * Live text extractor: paste text, pick options, copy or download the list.
 * Each tool passes its own toggles and a pure extract function from `lib/`.
 */
export function TextExtractorTool({
    name,
    description,
    noun,
    placeholder,
    filename,
    toggles,
    sortLabels = { asc: "A to Z", desc: "Z to A" },
    extract,
    summary,
}: {
    name: string;
    description: string;
    /** Singular and plural name of one extracted item, e.g. ["URL", "URLs"]. */
    noun: [string, string];
    placeholder: string;
    filename: string;
    toggles: ExtractorToggle[];
    sortLabels?: { asc: string; desc: string };
    extract: (text: string, options: Partial<ExtractListOptions> & Record<string, unknown>) => ExtractListResult;
    /** Extra stats shown above the list. */
    summary?: (result: ExtractListResult) => ReactNode;
}) {
    const baseId = useId();
    const [text, setText] = useState("");
    const [flags, setFlags] = useState<Record<string, boolean>>(() =>
        Object.fromEntries(toggles.map((toggle) => [toggle.id, toggle.defaultValue])),
    );
    const [unique, setUnique] = useState(DEFAULT_EXTRACT_LIST_OPTIONS.unique);
    const [sort, setSort] = useState<ExtractSort>(DEFAULT_EXTRACT_LIST_OPTIONS.sort);
    const [separator, setSeparator] = useState<ExtractSeparator>(DEFAULT_EXTRACT_LIST_OPTIONS.separator);
    const [copied, setCopied] = useState(false);

    const outcome = useMemo((): { result: ExtractListResult } | { error: string } | null => {
        if (!text.trim()) return null;
        try {
            return { result: extract(text, { ...flags, unique, sort, separator }) };
        } catch (caught) {
            return { error: caught instanceof Error ? caught.message : "Something went wrong." };
        }
    }, [text, flags, unique, sort, separator, extract]);

    const result = outcome && "result" in outcome ? outcome.result : null;
    const [one, many] = noun;

    const copy = async () => {
        if (!result?.text) return;
        await navigator.clipboard.writeText(result.text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const download = () => {
        if (!result?.text) return;
        downloadBytes(new TextEncoder().encode(`${result.text}\n`), filename, "text/plain;charset=utf-8");
    };

    const sortOptions: [ExtractSort, string][] = [
        ["original", "Original order"],
        ["asc", sortLabels.asc],
        ["desc", sortLabels.desc],
        ["frequency", "Most frequent first"],
    ];

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor={`${baseId}-input`}>Text</Label>
                    <Textarea
                        id={`${baseId}-input`}
                        value={text}
                        onChange={(event) => {
                            setText(event.target.value);
                            setCopied(false);
                        }}
                        rows={10}
                        className="min-h-40 font-mono text-sm"
                        placeholder={placeholder}
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-2">
                        <Checkbox id={`${baseId}-unique`} checked={unique} onCheckedChange={(checked) => setUnique(checked === true)} />
                        <Label htmlFor={`${baseId}-unique`}>Remove duplicates</Label>
                    </div>
                    {toggles.map((toggle) => (
                        <div key={toggle.id} className="flex items-center gap-2">
                            <Checkbox
                                id={`${baseId}-${toggle.id}`}
                                checked={flags[toggle.id] ?? false}
                                onCheckedChange={(checked) => setFlags((prev) => ({ ...prev, [toggle.id]: checked === true }))}
                            />
                            <Label htmlFor={`${baseId}-${toggle.id}`}>{toggle.label}</Label>
                        </div>
                    ))}
                    <div className="space-y-2">
                        <Label htmlFor={`${baseId}-sort`}>Order</Label>
                        <Select value={sort} onValueChange={(value) => setSort(value as ExtractSort)}>
                            <SelectTrigger id={`${baseId}-sort`} className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {sortOptions.map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor={`${baseId}-separator`}>Separator</Label>
                        <Select value={separator} onValueChange={(value) => setSeparator(value as ExtractSeparator)}>
                            <SelectTrigger id={`${baseId}-separator`} className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(SEPARATOR_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div aria-live="polite" className="space-y-3">
                    {outcome && "error" in outcome ? (
                        <p role="alert" className="text-sm text-destructive">
                            {outcome.error}
                        </p>
                    ) : result ? (
                        result.items.length > 0 ? (
                            <>
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="text-sm text-muted-foreground">
                                        {result.items.length} {result.items.length === 1 ? one : many}
                                        {result.duplicates > 0
                                            ? ` (${result.matches} found, ${result.duplicates} duplicate${result.duplicates === 1 ? "" : "s"} removed)`
                                            : ""}
                                    </p>
                                    <div className="ml-auto flex gap-2">
                                        <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>
                                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                            {copied ? "Copied" : "Copy"}
                                        </Button>
                                        <Button type="button" variant="outline" size="sm" onClick={download}>
                                            <Download className="size-4" />
                                            Download .txt
                                        </Button>
                                        <Button type="button" variant="outline" size="sm" onClick={() => setText("")}>
                                            <Trash2 className="size-4" />
                                            Clear
                                        </Button>
                                    </div>
                                </div>
                                {summary ? summary(result) : null}
                                <Textarea
                                    readOnly
                                    value={result.text}
                                    rows={Math.min(16, Math.max(4, result.items.length + 1))}
                                    className="font-mono text-sm"
                                    aria-label={`Extracted ${many}`}
                                />
                            </>
                        ) : (
                            <p className="text-sm text-muted-foreground">No {many} found in that text.</p>
                        )
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            Extracted {many} appear here as you type. Everything runs on this device.
                        </p>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
