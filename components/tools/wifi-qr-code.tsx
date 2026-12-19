"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { wifiQrCode } from "@/lib/tools/business";

export function WifiQrCodePage() {
    return (
        <FormTool
            name="WIFI QR Code"
            description="WIFI QR Code handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => wifiQrCode(fields)}
        />
    );
}
