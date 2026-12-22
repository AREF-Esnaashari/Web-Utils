import { ImageMetadataViewerPage } from "@/components/tools/image-metadata-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-metadata-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageMetadataViewerPage />}>
            <ToolHelp path="/image-metadata-viewer" />
        </ToolPageShell>
    );
}
