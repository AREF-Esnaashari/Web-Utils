import { QrCodeScannerPage } from "@/components/tools/qr-code-scanner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("qr-code-scanner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<QrCodeScannerPage />}>
            <ToolHelp path="/qr-code-scanner" />
        </ToolPageShell>
    );
}
