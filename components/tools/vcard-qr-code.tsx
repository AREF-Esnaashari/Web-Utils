"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { vcardQrCode } from "@/lib/tools/business";

export function VcardQrCodePage() {
    return (
        <FormTool
            name="Vcard QR Code"
            description="Vcard QR Code handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => vcardQrCode(fields)}
        />
    );
}
