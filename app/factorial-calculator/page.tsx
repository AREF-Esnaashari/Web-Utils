import { FactorialCalculatorPage } from "@/components/tools/factorial-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("factorial-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FactorialCalculatorPage />}>
            <ToolHelp path="/factorial-calculator" />
        </ToolPageShell>
    );
}
