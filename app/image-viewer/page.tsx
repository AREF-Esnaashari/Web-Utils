import { ImageViewerPage } from "@/components/tools/image-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageViewerPage />}>
            <ToolHelp path="/image-viewer" />
        </ToolPageShell>
    );
}
