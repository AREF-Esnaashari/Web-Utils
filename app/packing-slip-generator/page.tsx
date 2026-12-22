import { PackingSlipGeneratorPage } from "@/components/tools/packing-slip-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("packing-slip-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PackingSlipGeneratorPage />}>
            <ToolHelp path="/packing-slip-generator" />
        </ToolPageShell>
    );
}
