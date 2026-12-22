import { LinearRegressionCalculatorPage } from "@/components/tools/linear-regression-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linear-regression-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LinearRegressionCalculatorPage />}>
            <ToolHelp path="/linear-regression-calculator" />
        </ToolPageShell>
    );
}
