import { DurationCalculatorPage } from "@/components/tools/duration-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duration-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DurationCalculatorPage />}>
            <ToolHelp path="/duration-calculator" />
        </ToolPageShell>
    );
}
