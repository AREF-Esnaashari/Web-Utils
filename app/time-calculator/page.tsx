import { TimeCalculatorPage } from "@/components/tools/time-calculator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("time-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TimeCalculatorPage />}>
            <ToolHelp path="/time-calculator" />
        </ToolPageShell>
    );
}
