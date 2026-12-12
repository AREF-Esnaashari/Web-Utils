import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("geojson-viewer");

export default function Page() {
    return <CatalogToolPage slug="geojson-viewer" />;
}
