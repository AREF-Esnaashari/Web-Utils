import { MacWindowFramePage } from "@/components/tools/mac-window-frame";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mac-window-frame");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MacWindowFramePage />}>
            <ToolHelp path="/mac-window-frame" />
        </ToolPageShell>
    );
}
