import { GpxKmlGeojsonConverterPage } from "@/components/tools/gpx-kml-geojson-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gpx-kml-geojson-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GpxKmlGeojsonConverterPage />}>
            <ToolHelp path="/gpx-kml-geojson-converter" />
        </ToolPageShell>
    );
}
