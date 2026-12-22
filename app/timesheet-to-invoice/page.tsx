import { TimesheetToInvoicePage } from "@/components/tools/timesheet-to-invoice";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("timesheet-to-invoice");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TimesheetToInvoicePage />}>
            <ToolHelp path="/timesheet-to-invoice" />
        </ToolPageShell>
    );
}
