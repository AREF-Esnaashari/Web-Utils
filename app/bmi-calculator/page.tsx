import { BmiCalculatorPage } from "@/components/tools/bmi-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bmi-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BmiCalculatorPage />}>
            <ToolHelp path="/bmi-calculator" />
        </ToolPageShell>
    );
}
