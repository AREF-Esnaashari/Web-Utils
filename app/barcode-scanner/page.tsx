import { BarcodeScannerPage } from "@/components/tools/barcode-scanner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BarcodeScannerPage />}>
            <ToolHelp path="/barcode-scanner" />
        </ToolPageShell>
    );
}
