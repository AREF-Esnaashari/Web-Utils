import { TimeCardCalculatorPage } from "@/components/tools/time-card-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("time-card-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TimeCardCalculatorPage />}>
            <ToolHelp path="/time-card-calculator" />
        </ToolPageShell>
    );
}
