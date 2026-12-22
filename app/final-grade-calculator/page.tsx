import { FinalGradeCalculatorPage } from "@/components/tools/final-grade-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("final-grade-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FinalGradeCalculatorPage />}>
            <ToolHelp path="/final-grade-calculator" />
        </ToolPageShell>
    );
}
