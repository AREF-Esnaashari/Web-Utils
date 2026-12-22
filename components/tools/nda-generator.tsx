"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { ndaDocument } from "@/lib/business-docs";

const FIELDS: FormToolField[] = [
    {
        "id": "partyA",
        "label": "Party A (discloser)",
        "type": "text",
        "defaultValue": "Acme Inc."
    },
    {
        "id": "partyB",
        "label": "Party B",
        "type": "text",
        "defaultValue": "Beta LLC"
    },
    {
        "id": "type",
        "label": "Type",
        "type": "select",
        "defaultValue": "mutual",
        "options": [
            {
                "value": "mutual",
                "label": "Mutual"
            },
            {
                "value": "one-way",
                "label": "One-way (A discloses to B)"
            }
        ]
    },
    {
        "id": "purpose",
        "label": "Purpose",
        "type": "text",
        "defaultValue": "evaluating a possible partnership"
    },
    {
        "id": "years",
        "label": "Confidentiality period (years)",
        "type": "number",
        "defaultValue": "2"
    },
    {
        "id": "law",
        "label": "Governing law",
        "type": "text",
        "defaultValue": "the State of Delaware, USA"
    },
    {
        "id": "date",
        "label": "Date (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

export function NdaGeneratorPage() {
    return <FormTool name="NDA Generator" description="Generate a mutual or one-way non-disclosure agreement draft." fields={FIELDS} calculate={(fields) => ndaDocument(fields)} />;
}
