"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { qrCodeGenerator } from "@/lib/tools/text";

export function QrCodeGeneratorPage() {
    return (
        <TextTool
            name="QR Code Generator"
            description="QR Code Generator builds social or marketing text on this device."
            transform={(text, fields) => qrCodeGenerator(text, fields)}
        />
    );
}
