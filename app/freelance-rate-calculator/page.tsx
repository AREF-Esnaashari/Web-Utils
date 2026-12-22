import { FreelanceRateCalculatorPage } from "@/components/tools/freelance-rate-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("freelance-rate-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FreelanceRateCalculatorPage />}>
            <ToolHelp path="/freelance-rate-calculator" />
        </ToolPageShell>
    );
}
