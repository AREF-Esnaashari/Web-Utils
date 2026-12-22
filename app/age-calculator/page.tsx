import { AgeCalculatorPage } from "@/components/tools/age-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("age-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AgeCalculatorPage />}>
            <ToolHelp path="/age-calculator" />
        </ToolPageShell>
    );
}
