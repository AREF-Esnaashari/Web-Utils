import { StatisticsCalculatorPage } from "@/components/tools/statistics-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("statistics-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StatisticsCalculatorPage />}>
            <ToolHelp path="/statistics-calculator" />
        </ToolPageShell>
    );
}
