import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speed-distance-time");

export default function Page() {
    return <CatalogToolPage slug="speed-distance-time" />;
}
