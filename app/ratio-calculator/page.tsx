import { RatioCalculatorPage } from "@/components/tools/ratio-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ratio-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RatioCalculatorPage />}>
            <ToolHelp path="/ratio-calculator" />
        </ToolPageShell>
    );
}
