import { OutlookMsgViewerPage } from "@/components/tools/outlook-msg-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("outlook-msg-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OutlookMsgViewerPage />}>
            <ToolHelp path="/outlook-msg-viewer" />
        </ToolPageShell>
    );
}
