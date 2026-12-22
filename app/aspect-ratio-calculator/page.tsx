import { AspectRatioCalculatorPage } from "@/components/tools/aspect-ratio-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("aspect-ratio-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AspectRatioCalculatorPage />}>
            <ToolHelp path="/aspect-ratio-calculator" />
        </ToolPageShell>
    );
}
