import { GeojsonViewerPage } from "@/components/tools/geojson-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("geojson-viewer");

export default function Page() {
    return <GeojsonViewerPage />;
}
