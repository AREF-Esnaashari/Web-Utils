import { LineCounterPage } from "@/components/tools/line-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LineCounterPage />}>
            <ToolHelp path="/line-counter" />
        </ToolPageShell>
    );
}
