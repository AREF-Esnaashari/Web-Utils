"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { mimeLookupTool } from "@/lib/file-formats";

const FIELDS: FormToolField[] = [
    {
        "id": "query",
        "label": "Extensions or MIME type",
        "defaultValue": ".webp .svg application/pdf"
    }
];

export function MimeTypeLookupPage() {
    return <FormTool name="MIME Type Lookup" description="Find the MIME type of a file extension, or the extensions of a MIME type." fields={FIELDS} calculate={(fields) => mimeLookupTool(fields)} />;
}
