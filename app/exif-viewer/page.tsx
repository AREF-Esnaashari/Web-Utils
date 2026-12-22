import { ExifViewerPage } from "@/components/tools/exif-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExifViewerPage />}>
            <ToolHelp path="/exif-viewer" />
        </ToolPageShell>
    );
}
