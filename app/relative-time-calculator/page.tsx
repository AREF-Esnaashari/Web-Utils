import { RelativeTimeCalculatorPage } from "@/components/tools/relative-time-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("relative-time-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RelativeTimeCalculatorPage />}>
            <ToolHelp path="/relative-time-calculator" />
        </ToolPageShell>
    );
}
