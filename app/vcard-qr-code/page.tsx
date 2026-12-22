import { VcardQrCodePage } from "@/components/tools/vcard-qr-code";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vcard-qr-code");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VcardQrCodePage />}>
            <ToolHelp path="/vcard-qr-code" />
        </ToolPageShell>
    );
}
