"use client";

import { TextExtractorTool, type ExtractorToggle } from "@/components/tool-kit/text-extractor-tool";
import { extractNumbersFromText, numberStats } from "@/lib/extract-numbers";
import type { ExtractListResult } from "@/lib/text-extract";

const TOGGLES: ExtractorToggle[] = [
    { id: "thousands", label: "Read 1,234 as one number", defaultValue: true },
    { id: "negatives", label: "Keep minus signs", defaultValue: true },
    { id: "integersOnly", label: "Whole numbers only", defaultValue: false },
    { id: "keepFormat", label: "Keep original formatting", defaultValue: false },
];

function format(value: number): string {
    return Number.isInteger(value) || Math.abs(value) >= 1e15 ? String(value) : String(Number(value.toPrecision(12)));
}

function NumberSummary(result: ExtractListResult) {
    const stats = numberStats(result.items);
    if (!stats) return null;
    const cells: [string, number][] = [
        ["Count", stats.count],
        ["Sum", stats.sum],
        ["Min", stats.min],
        ["Max", stats.max],
        ["Average", stats.average],
    ];
    return (
        <dl className="grid grid-cols-2 gap-3 rounded-md border p-3 sm:grid-cols-5">
            {cells.map(([label, value]) => (
                <div key={label}>
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="font-semibold tabular-nums">{format(value)}</dd>
                </div>
            ))}
        </dl>
    );
}

export function ExtractNumbersPage() {
    return (
        <TextExtractorTool
            name="Extract Numbers"
            description="Pull every number out of pasted text, including decimals, negatives, thousands separators and scientific notation, with sum, min, max and average. Nothing leaves this tab."
            noun={["number", "numbers"]}
            placeholder={"Paste text containing numbers, for example:\nRevenue was $1,234.56 in Q1, -3.5% vs 2023, with 6.02e23 atoms."}
            filename="extract-numbers.txt"
            toggles={TOGGLES}
            sortLabels={{ asc: "Smallest first", desc: "Largest first" }}
            extract={extractNumbersFromText}
            summary={NumberSummary}
        />
    );
}
