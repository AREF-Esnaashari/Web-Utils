import { ExpenseReportPage } from "@/components/tools/expense-report";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("expense-report");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExpenseReportPage />}>
            <ToolHelp path="/expense-report" />
        </ToolPageShell>
    );
}
