import { LogarithmCalculatorPage } from "@/components/tools/logarithm-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("logarithm-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LogarithmCalculatorPage />}>
            <ToolHelp path="/logarithm-calculator" />
        </ToolPageShell>
    );
}
