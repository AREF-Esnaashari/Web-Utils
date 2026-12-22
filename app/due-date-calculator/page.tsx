import { DueDateCalculatorPage } from "@/components/tools/due-date-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("due-date-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DueDateCalculatorPage />}>
            <ToolHelp path="/due-date-calculator" />
        </ToolPageShell>
    );
}
