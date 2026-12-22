"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateBackupCodes } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "Number of codes",
        "type": "number",
        "defaultValue": "10"
    },
    {
        "id": "length",
        "label": "Characters per code",
        "type": "number",
        "defaultValue": "10"
    },
    {
        "id": "group",
        "label": "Group size (0 = none)",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "charset",
        "label": "Characters",
        "type": "select",
        "defaultValue": "alnum",
        "options": [
            {
                "value": "alnum",
                "label": "Letters and digits (no look-alikes)"
            },
            {
                "value": "digits",
                "label": "Digits only"
            }
        ]
    }
];

export function BackupCodesGeneratorPage() {
    return <FormTool name="Backup Codes Generator" description="Generate unique one-time backup codes for account recovery." fields={FIELDS} calculate={(fields) => generateBackupCodes(fields)} />;
}
