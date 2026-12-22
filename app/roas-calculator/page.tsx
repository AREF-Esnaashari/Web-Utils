import { RoasCalculatorPage } from "@/components/tools/roas-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roas-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RoasCalculatorPage />}>
            <ToolHelp path="/roas-calculator" />
        </ToolPageShell>
    );
}
