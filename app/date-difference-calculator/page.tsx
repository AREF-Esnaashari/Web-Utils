import { DateDifferenceCalculatorPage } from "@/components/tools/date-difference-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("date-difference-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DateDifferenceCalculatorPage />}>
            <ToolHelp path="/date-difference-calculator" />
        </ToolPageShell>
    );
}
