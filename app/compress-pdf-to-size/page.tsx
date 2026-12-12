import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-pdf-to-size");

export default function Page() {
    return <CatalogToolPage slug="compress-pdf-to-size" />;
}
