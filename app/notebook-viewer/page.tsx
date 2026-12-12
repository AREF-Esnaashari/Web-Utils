import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("notebook-viewer");

export default function Page() {
    return <CatalogToolPage slug="notebook-viewer" />;
}
