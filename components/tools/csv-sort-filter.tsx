"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvSortFilter } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "sortColumn",
        "label": "Sort by column",
        "kind": "text",
        "defaultValue": "",
        "hint": "Name or number"
    },
    {
        "id": "order",
        "label": "Order",
        "kind": "select",
        "defaultValue": "asc",
        "options": [
            {
                "value": "asc",
                "label": "Ascending"
            },
            {
                "value": "desc",
                "label": "Descending"
            }
        ]
    },
    {
        "id": "filter",
        "label": "Keep rows containing",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "filterColumn",
        "label": "Filter column (optional)",
        "kind": "text",
        "defaultValue": "",
        "hint": "Empty searches every column"
    },
    {
        "id": "delimiter",
        "label": "Input delimiter",
        "kind": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "tab",
                "label": "Tab"
            },
            {
                "value": "semicolon",
                "label": "Semicolon"
            },
            {
                "value": "pipe",
                "label": "Pipe"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: csvSortFilter(text, values) };
}

export function CsvSortFilterPage() {
    return (
        <LiveTextTool
            name="CSV Sort Filter"
            description="Sort CSV rows by a column and filter rows containing text."
            options={OPTIONS}
            compute={compute}
            filename="csv-sort-filter.txt"
        />
    );
}
