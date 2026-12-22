import { GpaCalculatorPage } from "@/components/tools/gpa-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gpa-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GpaCalculatorPage />}>
            <ToolHelp path="/gpa-calculator" />
        </ToolPageShell>
    );
}
