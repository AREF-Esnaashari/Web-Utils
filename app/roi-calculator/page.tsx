import { RoiCalculatorPage } from "@/components/tools/roi-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roi-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RoiCalculatorPage />}>
            <ToolHelp path="/roi-calculator" />
        </ToolPageShell>
    );
}
