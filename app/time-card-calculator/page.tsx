import { TimeCardCalculatorPage } from "@/components/tools/time-card-calculator";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("time-card-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TimeCardCalculatorPage />}>
            <ToolHelp path="/time-card-calculator" />
        </ToolPageShell>
    );
}
