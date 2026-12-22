import { SaasMetricsCalculatorPage } from "@/components/tools/saas-metrics-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("saas-metrics-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SaasMetricsCalculatorPage />}>
            <ToolHelp path="/saas-metrics-calculator" />
        </ToolPageShell>
    );
}
