import { PrintableCalendarPage } from "@/components/tools/printable-calendar";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("printable-calendar");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PrintableCalendarPage />}>
            <ToolHelp path="/printable-calendar" />
        </ToolPageShell>
    );
}
