import { IcsCalendarToolPage } from "@/components/tools/ics-calendar-tool";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ics-calendar-tool");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<IcsCalendarToolPage />}>
            <ToolHelp path="/ics-calendar-tool" />
        </ToolPageShell>
    );
}
