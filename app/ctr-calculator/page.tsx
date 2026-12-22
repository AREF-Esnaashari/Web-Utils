import { CtrCalculatorPage } from "@/components/tools/ctr-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ctr-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CtrCalculatorPage />}>
            <ToolHelp path="/ctr-calculator" />
        </ToolPageShell>
    );
}
