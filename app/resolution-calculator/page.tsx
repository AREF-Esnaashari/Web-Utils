import { ResolutionCalculatorPage } from "@/components/tools/resolution-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resolution-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResolutionCalculatorPage />}>
            <ToolHelp path="/resolution-calculator" />
        </ToolPageShell>
    );
}
