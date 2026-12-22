import { SleepCalculatorPage } from "@/components/tools/sleep-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sleep-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SleepCalculatorPage />}>
            <ToolHelp path="/sleep-calculator" />
        </ToolPageShell>
    );
}
