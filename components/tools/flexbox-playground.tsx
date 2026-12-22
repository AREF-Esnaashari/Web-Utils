"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { flexbox } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "direction",
        "label": "flex-direction",
        "defaultValue": "row",
        "kind": "select",
        "options": [
            {
                "value": "row",
                "label": "row"
            },
            {
                "value": "row-reverse",
                "label": "row-reverse"
            },
            {
                "value": "column",
                "label": "column"
            },
            {
                "value": "column-reverse",
                "label": "column-reverse"
            }
        ]
    },
    {
        "id": "wrap",
        "label": "flex-wrap",
        "defaultValue": "wrap",
        "kind": "select",
        "options": [
            {
                "value": "nowrap",
                "label": "nowrap"
            },
            {
                "value": "wrap",
                "label": "wrap"
            },
            {
                "value": "wrap-reverse",
                "label": "wrap-reverse"
            }
        ]
    },
    {
        "id": "justify",
        "label": "justify-content",
        "defaultValue": "center",
        "kind": "select",
        "options": [
            {
                "value": "flex-start",
                "label": "flex-start"
            },
            {
                "value": "center",
                "label": "center"
            },
            {
                "value": "flex-end",
                "label": "flex-end"
            },
            {
                "value": "space-between",
                "label": "space-between"
            },
            {
                "value": "space-around",
                "label": "space-around"
            },
            {
                "value": "space-evenly",
                "label": "space-evenly"
            }
        ]
    },
    {
        "id": "align",
        "label": "align-items",
        "defaultValue": "center",
        "kind": "select",
        "options": [
            {
                "value": "stretch",
                "label": "stretch"
            },
            {
                "value": "flex-start",
                "label": "flex-start"
            },
            {
                "value": "center",
                "label": "center"
            },
            {
                "value": "flex-end",
                "label": "flex-end"
            },
            {
                "value": "baseline",
                "label": "baseline"
            }
        ]
    },
    {
        "id": "gap",
        "label": "Gap",
        "defaultValue": "12",
        "kind": "number",
        "min": 0,
        "max": 64
    },
    {
        "id": "items",
        "label": "Items",
        "defaultValue": "5",
        "kind": "number",
        "min": 1,
        "max": 12
    }
];

export function FlexboxPlaygroundPage() {
    return <CssPreviewTool name="Flexbox Playground" description="Experiment with flexbox direction, wrap, justify, align and gap." fields={FIELDS} generate={flexbox} filename="flexbox-playground.css" />;
}
