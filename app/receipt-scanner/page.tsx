import { ReceiptScannerPage } from "@/components/tools/receipt-scanner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("receipt-scanner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReceiptScannerPage />}>
            <ToolHelp path="/receipt-scanner" />
        </ToolPageShell>
    );
}
