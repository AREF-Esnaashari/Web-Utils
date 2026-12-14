"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { classicalCiphers } from "@/lib/tools/text";

export function ClassicalCiphersPage() {
    return (
        <TextTool
            name="Classical Ciphers"
            description="Classical Ciphers transforms pasted text on this device."
            fields={[
                {
                    id: "a",
                    label: "Shift",
                    type: "number",
                    placeholder: "13",
                },
            ]}
            transform={(text, fields) => classicalCiphers(text, fields)}
        />
    );
}
