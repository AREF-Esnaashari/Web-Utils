"use client";

import React, { useMemo, useState } from 'react';
import {
    ChevronRight,
    ChevronDown,
    Copy,
    ChevronsDownUp,
    ChevronsUpDown,
    Search,
    X,
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

function matchesQuery(value: unknown, label: string | undefined, query: string): boolean {
    if (!query) return true;
    if (label && label.toLowerCase().includes(query)) return true;
    if (value === null || typeof value !== 'object') {
        return String(value).toLowerCase().includes(query);
    }
    if (Array.isArray(value)) {
        return value.some((item, idx) => matchesQuery(item, String(idx), query));
    }
    return Object.entries(value as Record<string, unknown>).some(([k, v]) => matchesQuery(v, k, query));
}

interface JsonNodeProps {
    data: unknown;
    depth?: number;
    path: string;
    label?: string;
    expandSignal: { mode: 'default' | 'expand' | 'collapse'; seq: number };
    searchQuery: string;
}

const JsonNode = ({ data, depth = 0, path = "", label, expandSignal, searchQuery }: JsonNodeProps) => {
    const [manualOpen, setManualOpen] = useState<boolean | null>(null);
    const [lastSeq, setLastSeq] = useState(expandSignal.seq);

    if (expandSignal.seq !== lastSeq) {
        setLastSeq(expandSignal.seq);
        setManualOpen(expandSignal.mode === 'expand' ? true : expandSignal.mode === 'collapse' ? false : null);
    }

    const isExpanded = searchQuery
        ? true
        : manualOpen !== null
            ? manualOpen
            : depth < 2;

    const type = typeof data;
    const isObject = data !== null && type === 'object';
    const isArray = Array.isArray(data);

    if (searchQuery && !matchesQuery(data, label, searchQuery)) {
        return null;
    }

    const toggle = () => setManualOpen(!isExpanded);

    const copyPath = (e: React.MouseEvent) => {
        e.stopPropagation();
        const target = path || '$';
        navigator.clipboard.writeText(target);
        toast.success(`Path copied: ${target}`);
    };

    const copyValue = (e: React.MouseEvent) => {
        e.stopPropagation();
        const text = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
        navigator.clipboard.writeText(text);
        toast.success('Value copied');
    };

    if (isObject) {
        const objData = data as Record<string, unknown>;
        const keys = Object.keys(objData);
        const isEmpty = keys.length === 0;

        return (
            <div className="space-y-0.5">
                <div
                    className="flex items-center gap-1.5 group cursor-pointer hover:bg-zinc-100 dark:hover:bg-white/5 px-2 py-0.5 rounded transition-colors"
                    onClick={toggle}
                >
                    <div className="flex items-center gap-0.5">
                        {!isEmpty && (
                            isExpanded ? <ChevronDown className="size-3.5 text-zinc-400" /> : <ChevronRight className="size-3.5 text-zinc-400" />
                        )}
                        {isEmpty && <div className="size-3.5" />}
                    </div>

                    {label !== undefined && (
                        <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs">{label}:</span>
                    )}

                    <span className="text-zinc-400 text-[10px] font-mono">
                        {isArray ? `Array[${keys.length}]` : `Object{${keys.length}}`}
                    </span>

                    <button
                        type="button"
                        onClick={copyPath}
                        className="opacity-0 group-hover:opacity-100 px-1 py-0.5 text-[10px] text-muted-foreground hover:text-indigo-500 transition-opacity"
                        title="Copy property path"
                    >
                        Path
                    </button>
                    <button
                        type="button"
                        onClick={copyValue}
                        className="opacity-0 group-hover:opacity-100 p-0.5 text-muted-foreground hover:text-indigo-500 transition-opacity"
                        title="Copy value JSON"
                        aria-label="Copy value"
                    >
                        <Copy className="size-3" />
                    </button>
                </div>

                {isExpanded && !isEmpty && (
                    <div className="ml-4 pl-3 border-l border-zinc-200 dark:border-zinc-800 space-y-0.5">
                        {keys.map((key) => (
                            <JsonNode
                                key={key}
                                data={objData[key]}
                                depth={depth + 1}
                                path={isArray ? `${path}[${key}]` : path ? `${path}.${key}` : key}
                                label={key}
                                expandSignal={expandSignal}
                                searchQuery={searchQuery}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    }

    const numValue = Number(data);
    const displayValue =
        data === null ? 'null' : type === 'string' ? `"${data}"` : String(data);

    return (
        <div className="flex items-center gap-2 px-2 py-0.5 group hover:bg-zinc-100 dark:hover:bg-white/5 rounded transition-colors">
            <div className="size-3.5" />
            {label !== undefined && (
                <span className="text-zinc-900 dark:text-zinc-200 font-medium text-xs">{label}:</span>
            )}
            <span
                className={cn(
                    "text-xs font-mono break-all",
                    data === null
                        ? "text-rose-500 dark:text-rose-400 italic"
                        : type === 'string'
                            ? "text-emerald-600 dark:text-emerald-400"
                            : type === 'number'
                                ? "text-blue-600 dark:text-blue-400"
                                : type === 'boolean'
                                    ? "text-amber-600 dark:text-amber-400"
                                    : "text-zinc-500"
                )}
            >
                {displayValue}
            </span>

            {type === 'number' && numValue > 1000000000 && numValue < 3000000000 && (
                <Badge variant="outline" className="text-[9px] bg-indigo-500/10 text-indigo-500 border-indigo-500/20 py-0 h-4 px-1.5">
                    Epoch
                </Badge>
            )}

            <button
                type="button"
                onClick={copyPath}
                className="opacity-0 group-hover:opacity-100 px-1 py-0.5 text-[10px] text-muted-foreground hover:text-indigo-500 transition-opacity"
                title="Copy property path"
            >
                Path
            </button>
            <button
                type="button"
                onClick={copyValue}
                className="opacity-0 group-hover:opacity-100 p-0.5 text-muted-foreground hover:text-indigo-500 transition-opacity"
                title="Copy value"
                aria-label="Copy value"
            >
                <Copy className="size-3" />
            </button>
        </div>
    );
};

export function JsonTreeViewer({ data }: { data: unknown }) {
    const [search, setSearch] = useState("");
    const [expandSignal, setExpandSignal] = useState<{ mode: 'default' | 'expand' | 'collapse'; seq: number }>({
        mode: 'default',
        seq: 0,
    });

    const query = useMemo(() => search.trim().toLowerCase(), [search]);

    if (data === undefined) {
        return <div className="p-8 text-center text-sm text-muted-foreground">Enter valid JSON to inspect its tree</div>;
    }

    return (
        <div className="flex h-full flex-col bg-background">
            <div className="flex flex-wrap items-center gap-2 border-b px-3 py-2 bg-muted/20">
                <div className="relative flex-1 min-w-[160px]">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Filter keys or values..."
                        aria-label="Filter JSON tree"
                        className="h-7 pl-8 pr-7 text-xs"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear tree filter"
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    )}
                </div>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1"
                    onClick={() => setExpandSignal((prev) => ({ mode: 'expand', seq: prev.seq + 1 }))}
                >
                    <ChevronsUpDown className="size-3" />
                    Expand
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1"
                    onClick={() => setExpandSignal((prev) => ({ mode: 'collapse', seq: prev.seq + 1 }))}
                >
                    <ChevronsDownUp className="size-3" />
                    Collapse
                </Button>
            </div>
            <div className="flex-1 overflow-auto p-3 font-mono select-text">
                <JsonNode
                    data={data}
                    path=""
                    expandSignal={expandSignal}
                    searchQuery={query}
                />
            </div>
        </div>
    );
}
