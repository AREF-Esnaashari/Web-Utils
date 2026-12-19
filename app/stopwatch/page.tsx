import { StopwatchPage } from "@/components/tools/stopwatch";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("stopwatch");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StopwatchPage />}>
            <ToolHelp path="/stopwatch" />
        </ToolPageShell>
    );
}
