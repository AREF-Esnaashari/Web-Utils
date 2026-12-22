import { HexViewerPage } from "@/components/tools/hex-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hex-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HexViewerPage />}>
            <ToolHelp path="/hex-viewer" />
        </ToolPageShell>
    );
}
