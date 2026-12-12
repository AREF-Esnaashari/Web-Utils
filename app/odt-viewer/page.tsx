import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("odt-viewer");

export default function Page() {
    return <CatalogToolPage slug="odt-viewer" />;
}
