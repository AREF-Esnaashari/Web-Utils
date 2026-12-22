import { GoldenRatioCalculatorPage } from "@/components/tools/golden-ratio-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("golden-ratio-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GoldenRatioCalculatorPage />}>
            <ToolHelp path="/golden-ratio-calculator" />
        </ToolPageShell>
    );
}
