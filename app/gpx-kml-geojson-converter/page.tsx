import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gpx-kml-geojson-converter");

export default function Page() {
    return <CatalogToolPage slug="gpx-kml-geojson-converter" />;
}
