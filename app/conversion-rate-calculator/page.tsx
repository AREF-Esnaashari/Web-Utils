import { ConversionRateCalculatorPage } from "@/components/tools/conversion-rate-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("conversion-rate-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ConversionRateCalculatorPage />}>
            <ToolHelp path="/conversion-rate-calculator" />
        </ToolPageShell>
    );
}
