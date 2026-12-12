"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { addPrefixSuffix } from "@/lib/tools/text";

export function AddPrefixSuffixPage() {
    return (
        <TextTool
            name="Add Prefix Suffix"
            description="Add Prefix Suffix transforms pasted text on this device."
            fields={[{"id":"a","label":"Prefix","type":"text","placeholder":"> "},{"id":"b","label":"Suffix","type":"text"}]}
            transform={(text, fields) => addPrefixSuffix(text, fields)}
        />
    );
}
