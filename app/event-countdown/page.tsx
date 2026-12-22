import { EventCountdownPage } from "@/components/tools/event-countdown";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("event-countdown");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EventCountdownPage />}>
            <ToolHelp path="/event-countdown" />
        </ToolPageShell>
    );
}
