import { BarcodeGeneratorPage } from "@/components/tools/barcode-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BarcodeGeneratorPage />}>
            <ToolHelp path="/barcode-generator" />
        </ToolPageShell>
    );
}
