import { ReceiptGeneratorPage } from "@/components/tools/receipt-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("receipt-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReceiptGeneratorPage />}>
            <ToolHelp path="/receipt-generator" />
        </ToolPageShell>
    );
}
