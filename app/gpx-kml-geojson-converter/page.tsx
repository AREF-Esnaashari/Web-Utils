import { GpxKmlGeojsonConverterPage } from "@/components/tools/gpx-kml-geojson-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gpx-kml-geojson-converter");

export default function Page() {
    return <GpxKmlGeojsonConverterPage />;
}
