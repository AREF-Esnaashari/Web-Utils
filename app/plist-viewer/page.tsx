import { PlistViewerPage } from "@/components/tools/plist-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("plist-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PlistViewerPage />}>
            <ToolHelp path="/plist-viewer" />
        </ToolPageShell>
    );
}
