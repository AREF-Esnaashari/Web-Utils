import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-type-detector");

export default function Page() {
    return <CatalogToolPage slug="file-type-detector" />;
}
