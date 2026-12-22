import { ReadingTimeCalculatorPage } from "@/components/tools/reading-time-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reading-time-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReadingTimeCalculatorPage />}>
            <ToolHelp path="/reading-time-calculator" />
        </ToolPageShell>
    );
}
