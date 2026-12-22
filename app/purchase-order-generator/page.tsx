import { PurchaseOrderGeneratorPage } from "@/components/tools/purchase-order-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("purchase-order-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PurchaseOrderGeneratorPage />}>
            <ToolHelp path="/purchase-order-generator" />
        </ToolPageShell>
    );
}
