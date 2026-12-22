import { GeojsonViewerPage } from "@/components/tools/geojson-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("geojson-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GeojsonViewerPage />}>
            <ToolHelp path="/geojson-viewer" />
        </ToolPageShell>
    );
}
