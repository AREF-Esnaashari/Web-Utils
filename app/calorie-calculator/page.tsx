import { CalorieCalculatorPage } from "@/components/tools/calorie-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("calorie-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CalorieCalculatorPage />}>
            <ToolHelp path="/calorie-calculator" />
        </ToolPageShell>
    );
}
