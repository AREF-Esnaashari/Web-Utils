import { WindowsWindowFramePage } from "@/components/tools/windows-window-frame";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("windows-window-frame");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WindowsWindowFramePage />}>
            <ToolHelp path="/windows-window-frame" />
        </ToolPageShell>
    );
}
