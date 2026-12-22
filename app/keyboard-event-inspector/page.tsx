import { KeyboardEventInspectorPage } from "@/components/tools/keyboard-event-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("keyboard-event-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<KeyboardEventInspectorPage />}>
            <ToolHelp path="/keyboard-event-inspector" />
        </ToolPageShell>
    );
}
