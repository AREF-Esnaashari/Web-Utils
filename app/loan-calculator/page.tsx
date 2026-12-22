import { LoanCalculatorPage } from "@/components/tools/loan-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("loan-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LoanCalculatorPage />}>
            <ToolHelp path="/loan-calculator" />
        </ToolPageShell>
    );
}
