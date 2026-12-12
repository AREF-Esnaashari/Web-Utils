import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shape-area-volume");

export default function Page() {
    return <CatalogToolPage slug="shape-area-volume" />;
}
